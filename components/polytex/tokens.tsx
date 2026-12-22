/**
 * Tokens de la landing Polytex. Misma maquinaria que /cribmaster: redefine las
 * variables `--c-*` bajo `[data-polytex]` con el azul y el naranja de la marca.
 */
export function PolytexTokens() {
  return (
    <style
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: `
[data-polytex]{
  --c-ink:#111111;
  --c-ink-2:#3c3c3c;
  --c-muted:#6d6d6d;
  --c-paper:#ffffff;
  --c-surface:#f1f1ef;
  --c-surface-2:#f7f7f5;
  --c-line:#e4e4e4;
  --c-dark:#0e1f44;
  --c-dark-2:#16306a;
  --c-accent:#1b3a78;
  --c-accent-hover:#16306a;
  --c-accent-2:#f28c28;
  --c-jeren:#0a2540;
  --c-jeren-2:#123c63;
  --c-grad:linear-gradient(90deg,#f28c28,#f7ab5c);
  color:var(--c-ink);
  background:var(--c-paper);
}
[data-polytex] ::selection{background:#fde0c2;color:#111111;}
[data-polytex] :focus-visible{outline:2px solid var(--c-accent-2);outline-offset:2px;}
[data-polytex] .c-rule{height:3px;width:56px;background:var(--c-grad);border-radius:2px;}
[data-polytex] .px-acento{color:var(--c-accent-2);}
`,
      }}
    />
  )
}
