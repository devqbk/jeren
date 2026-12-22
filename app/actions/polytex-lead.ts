"use server"

import { registrarEnCrm } from "@/lib/crm"
import { enviarMail } from "@/lib/mailer"
import { PAISES } from "@/lib/cimat-content"

export type PolytexLeadState = {
  /** `silent`: bot que cayó en el honeypot. Ve la pantalla de éxito, no cuenta. */
  status: "idle" | "success" | "silent" | "error"
  message: string
  errors?: Record<string, string>
  codigo?: string
}

const ATRIBUCION = [
  "page_url",
  "cta_location",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  // Ids de clic de Google Ads: con esto en el mail, la conversión se puede
  // importar offline cuando Fabián califica el lead.
  "gclid",
  "gbraid",
  "wbraid",
  "device_type",
  "referrer",
] as const

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY not set")
    return false
  }
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  })
  const data = await response.json()
  return data.success === true
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function sendPolytexLead(
  _prevState: PolytexLeadState,
  formData: FormData
): Promise<PolytexLeadState> {
  const get = (k: string) => ((formData.get(k) as string) ?? "").trim()

  const nombre = get("nombre")
  const empresa = get("empresa")
  const cargo = get("cargo")
  const email = get("email")
  const telefono = get("telefono")
  const operacion = get("operacion")
  const pais = get("pais")
  const trampa = get("website")

  const errors: Record<string, string> = {}
  if (!nombre) errors.nombre = "Escriba su nombre y apellido."
  if (!empresa) errors.empresa = "Escriba el nombre de su empresa."
  if (!email) errors.email = "Escriba su email."
  if (!PAISES.some((p) => p.value === pais)) errors.pais = "Seleccione su país."
  else if (!EMAIL_RE.test(email)) errors.email = "Ese email no parece válido."

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Revise los campos marcados.", errors, codigo: "VALIDACION" }
  }

  if (trampa) return { status: "silent", message: "" }

  const turnstileToken = get("cf-turnstile-response")
  if (process.env.TURNSTILE_SECRET_KEY) {
    if (!turnstileToken) {
      return {
        status: "error",
        message: "Complete la verificación de seguridad y vuelva a enviar.",
        codigo: "CF-SIN-TOKEN",
      }
    }
    if (!(await verifyTurnstile(turnstileToken))) {
      return { status: "error", message: "La verificación de seguridad falló. Pruebe de nuevo.", codigo: "CF-RECHAZADO" }
    }
  }

  const paisLabel = PAISES.find((p) => p.value === pais)?.label ?? pais

  const filas: [string, string][] = [
    ["Nombre", nombre],
    ["Empresa", empresa],
    ["Cargo", cargo || "—"],
    ["Email", email],
    ["Teléfono / WhatsApp", telefono || "—"],
    ["País", paisLabel],
    ["Operación", operacion || "—"],
  ]

  const atribucion = ATRIBUCION.map((k) => [k, get(k)] as [string, string]).filter(([, v]) => v !== "")

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <div style="background-color: #0e1f44; padding: 24px; border-radius: 8px 8px 0 0; border-bottom: 4px solid #f28c28;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px;">Consulta Polytex — jeren.com/polytex</h1>
        <p style="color: #bdbdbd; margin: 6px 0 0; font-size: 13px;">${esc(empresa)}</p>
      </div>
      <div style="background-color: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-top: none;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          ${filas
            .map(
              ([k, v]) => `<tr>
            <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 170px; vertical-align: top;">${esc(k)}</td>
            <td style="padding: 8px 0; color: #4b5563; white-space: pre-line;">${esc(v)}</td>
          </tr>`
            )
            .join("")}
        </table>
      </div>
      ${
        atribucion.length > 0
          ? `<div style="background-color: #f3f4f6; padding: 16px 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
        <p style="margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #6b7280;">Atribución</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px; color: #6b7280;">
          ${atribucion
            .map(([k, v]) => `<tr><td style="padding: 3px 0; width: 170px;">${esc(k)}</td><td style="padding: 3px 0;">${esc(v)}</td></tr>`)
            .join("")}
        </table>
      </div>`
          : ""
      }
    </div>
  `

  // Mail y CRM en paralelo: con que uno de los dos registre el contacto, no se pierde.
  const [resultado, crm] = await Promise.all([
    enviarMail({
      origen: "polytex-lead",
      nombre: "Landing Polytex — JEREN",
      asunto: `[Polytex] ${empresa} — ${nombre}`,
      responderA: email,
      html,
    }),
    registrarEnCrm({
      campana: "polytex",
      nombre,
      empresa,
      email,
      telefono,
      cargo,
      pais: paisLabel,
      detalle: [["Operación", operacion]],
      atribucion,
    }),
  ])
  if (!crm.ok) console.error(`[polytex-lead] CRM: ${crm.codigo}`)

  if (resultado.ok || crm.ok) return { status: "success", message: "" }

  return {
    status: "error",
    message: "Hubo un problema al enviar la consulta. Pruebe de nuevo o escríbanos a info@jeren.com.",
    codigo: resultado.codigo,
  }
}
