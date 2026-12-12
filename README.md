# ORANDO SENHOR

Landing page estática da marca ORANDO SENHOR, com versões desktop/responsiva e
mobile dedicadas.

## Estrutura do projeto

```text
OrandoSenhor/
├── index.html             # Estrutura da versão desktop/responsiva
├── style.css              # Estilos personalizados da versão desktop
├── index-tailwind.js      # Configuração do Tailwind da versão desktop
├── index.js               # Interações da versão desktop
├── mobile.html            # Estrutura da versão mobile
├── mobile.css             # Estilos personalizados da versão mobile
├── mobile-tailwind.js     # Configuração do Tailwind da versão mobile
├── mobile.js              # Interações da versão mobile
└── README.md
```

Os arquivos HTML contêm apenas a estrutura e os elementos da página. Os estilos
personalizados ficam nos arquivos CSS, enquanto as configurações do Tailwind e
as interações ficam nos arquivos JavaScript correspondentes.

## Como executar

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão Live Server.
3. Clique com o botão direito em `index.html` ou `mobile.html`.
4. Selecione **Open with Live Server**.

Também é possível abrir os arquivos HTML diretamente no navegador, mas o Live
Server facilita o desenvolvimento e a atualização automática.

## Tecnologias

- HTML5
- CSS personalizado
- Tailwind CSS via CDN
- Google Fonts e Material Symbols
- JavaScript puro

## Interações existentes

- Simulador de mensagem para o WhatsApp
- Copiar mensagem para a área de transferência
- Seleção de modelos e rolagem para o simulador
- FAQ em acordeão na versão mobile
- Botões flutuantes e balão de atendimento do WhatsApp
- Navegação por links de âncoras

## Personalização

### Número do WhatsApp

Procure pelo número `5513997204589` nos arquivos HTML e JavaScript e substitua
por outro número contendo apenas código do país, DDD e telefone.

### Textos, modelos e preços

Os textos, modelos e preços ficam diretamente no arquivo HTML correspondente.
Edite o conteúdo da página e mantenha as classes existentes para preservar o
layout.

### Cores e estilos

- Estilos da versão desktop: `style.css`
- Estilos da versão mobile: `mobile.css`
- Configurações de cores e tamanhos do Tailwind:
  `index-tailwind.js` e `mobile-tailwind.js`

### Imagens

As imagens atuais são carregadas por URLs externas. Para usar imagens locais,
crie uma pasta `assets/images`, coloque os arquivos nela e altere o atributo
`src` das tags `<img>` no HTML correspondente.

## Publicação

O projeto é totalmente estático. Pode ser publicado no GitHub Pages, Netlify,
Vercel ou em qualquer hospedagem de arquivos estáticos.

Ao publicar, mantenha todos os arquivos na mesma pasta, pois os links entre
HTML, CSS e JavaScript são relativos.
