# H&H Services

Vitrine de sites da H&H Services: modelos prontos para o cliente escolher e projetos já entregues.

- `index.html`: a vitrine (modelos, clientes, serviços, encomenda sob medida)
- `modelos/`: um site de demonstração por segmento (elétrica, advocacia, contabilidade)
- `config.js`: nome da marca e número do WhatsApp usados em todas as páginas

Site estático, sem build. Para publicar, basta servir a pasta (GitHub Pages, Netlify, Vercel ou qualquer hospedagem).

## Adicionar um projeto ou modelo

No fim do `index.html`, edite a lista `itens`. Cada item tem `tipo` (`cliente` ou `modelo`), nome, segmento, link e cores da miniatura.

## Sites de clientes

`modelos/company/` é uma cópia do site da Company (repositório próprio `company-reformas`) para exibir na vitrine, com nome do responsável, telefones, e-mail e posts do Instagram trocados por dados de exemplo. Ao atualizar o site original, copie de novo e repita essa troca.

As prévias da vitrine abrem cada página com `#p`, que esconde a faixa de demonstração.
