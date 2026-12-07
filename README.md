# Do Prado e Rodrigues — Advocacia e Consultoria Jurídica

Landing page estática (HTML/CSS/JS, sem build) publicada no Vercel.

- `/trabalhista` e `/bancario` — duas LPs separadas (geradas pelo mesmo modelo; estilos em `assets/lp.css`, scripts em `assets/lp.js`)
- `/` — redireciona para `/trabalhista`
- `/redirect/trabalhista` e `/redirect/bancario` — telas pós-formulário de cada LP (conversões + WhatsApp do escritório); `/redirect` só encaminha para uma delas
- `/dashboard` — painel de leads com login (Supabase Auth)
- `assets/` — logo, favicon e imagem de compartilhamento

## Dados
- Supabase "ADS BR CLIENTES" (`qxhnjzyhtllmtdrcyygi`), tabelas `lp_visits` e `lp_leads` com `site` = `do-prado-trabalhista` ou `do-prado-bancario`.
- Acesso ao painel liberado via `lp_acessos` para `admin@do-prado-rodrigues.adsbr.internal` (usuário exibido: `admin`).
- Fotos de fundo no bucket público `lp-assets/do-prado-rodrigues/`, otimizadas pelo Vercel (`/_vercel/image`).

## Pendências
- WhatsApp do escritório: 5543999652030 (em `CONFIG.FONE` de cada redirect). Ainda faltam `PIXEL_ID`, `GTM_ID`, `AW_ID`, `AW_LABEL`.
- Número da OAB no rodapé (Provimento 205/2021).

## Ajustes de dez/2026 (pedido da cliente)
- Sem formulário: todos os botões (topo, hero, contato e flutuante) abrem direto o WhatsApp (43) 99965-2030 com mensagem pronta por área.
- Conversão "LEAD ADSBR" do Google Ads dispara no clique do WhatsApp (1x por sessão), via `assets/lp.js`. As páginas `/redirect/*` continuam no ar, mas não são mais usadas pelas LPs.
- Seção "O escritório": fotos (`assets/dra-caricia.jpg` na Trabalhista, `assets/dra-luciane.jpg` na Bancário, avatares das duas nos cards), Dra. Luciane do Prado (OAB/PR 87.851) e Dra. Carícia Alves Rodrigues (OAB/PR 119.175), Apucarana/PR + 100 km + online no Paraná.
- Botões intermediários removidos ("Ver situações", CTA do meio da página e link para a outra área).
