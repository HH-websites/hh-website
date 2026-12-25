# H&H Services

Vitrine de sites da H&H Services: modelos prontos para o cliente escolher e projetos já entregues.

- `index.html`: a vitrine (modelos, clientes, serviços, encomenda sob medida)
- `modelos/`: um site de demonstração por segmento (elétrica, advocacia, contabilidade, informática, clínica, barbearia, imobiliária)
- `logo.svg` e `apple-touch-icon.png`: logo do cabeçalho e ícones da aba e do celular
- `config.js`: nome da marca e número do WhatsApp usados em todas as páginas

Site estático, sem build. Para publicar, basta servir a pasta (GitHub Pages, Netlify, Vercel ou qualquer hospedagem).

## Adicionar um projeto ou modelo

No fim do `index.html`, edite a lista `itens`. Cada item tem `tipo` (`cliente` ou `modelo`), nome, segmento, link e cores da miniatura.

## Sites de clientes

`modelos/company/` é uma cópia do site da Company (repositório próprio `company-reformas`) para exibir na vitrine, sem o nome do responsável (pedido do Helber). Telefones, e-mail e Instagram são os reais. Ao atualizar o site original, copie de novo e tire o nome outra vez.

As prévias da vitrine abrem cada página com `#p`, que esconde a faixa de demonstração.

## Modelos

Cada modelo tem visual próprio e usa `modelos/demo.js` para a faixa de demonstração e as animações de entrada (elementos com `data-r`).

Em `imobiliaria.html`, os imóveis ficam na lista `im`: valores, cômodos da planta e o desenho da fachada (`des`). A rua, a busca, a lista e o formulário saem dela.

## Studio

`studio.html` deixa o cliente escolher um modelo e trocar nome, título, frase, WhatsApp e cor, com prévia ao vivo, e mandar o resultado pelo WhatsApp. Nos modelos, os campos editáveis têm `data-s` (`marca`, `titulo`, `sub`, `fone`) e a cor principal é a variável CSS indicada em `data-cor` no `<body>`. `studio.html#eletrica` abre já com um modelo escolhido.
