ORANDO SENHOR — Potes de Bênção & Presentes Cristãos

Landing page artesanal, devocional e acolhedora desenvolvida para a marca ORANDO SENHOR, especializada em potes de bênção com versículos bíblicos enrolados à mão, peças de decoração cristã e presentes com propósito.



📁 Estrutura do Projeto para VS Code

Organize os arquivos da seguinte maneira dentro de uma pasta no seu computador:

orando-senhor/
├── index.html          # Versão principal / Desktop e responsiva
├── mobile.html         # Versão dedicada para dispositivos móveis
├── README.md           # Guia de instalação, edição e publicação
└── assets/
    └── images/         # (Opcional) Fotos locais caso deseje substituir as imagens em nuvem



🚀 Como Executar Localmente no VS Code





Baixar ou Copiar os Códigos:





Salve o código da versão principal como index.html.



Salve o código da versão mobile como mobile.html.



Salve este documento como README.md.



Abrir no Visual Studio Code:





Abra o VS Code.



Vá no menu superior: File (Arquivo) > Open Folder... (Abrir Pasta) e selecione a pasta orando-senhor.



Visualizar no Navegador (Live Server):





Instale a extensão Live Server (do autor Ritwick Dey) na aba de Extensões do VS Code (Ctrl+Shift+X ou Cmd+Shift+X).



Clique com o botão direito sobre o arquivo index.html (ou mobile.html) e escolha "Open with Live Server".



A página abrirá automaticamente no seu navegador padrão e será atualizada em tempo real sempre que você salvar alterações (Ctrl+S / Cmd+S).



🛠️ Tecnologias Utilizadas





HTML5 Semântico: Estrutura acessível com metatags de SEO e Open Graph para compartilhamento em redes sociais.



Tailwind CSS (via CDN): Estilização rápida e flexível através de classes utilitárias modernas.



Google Fonts:





Playfair Display: Tipografia serifada clássica para títulos elegantes e devocionais.



Plus Jakarta Sans: Tipografia moderna e legível para parágrafos e botões.



Google Material Symbols & Icons: Ícones minimalistas para complementos, navegação e tópicos explicativos.



Vanilla JavaScript:





Rolagem suave (Smooth Scroll) para links de âncoras.



Temporizador de 4 segundos para o balão flutuante de acolhimento do WhatsApp.



Botão de fechar (dismiss) para o balão.



Simulador interativo de mensagens de pedido com cópia rápida para o WhatsApp.



⚙️ Personalizações Rápidas

1. Alterar Número de Telefone ou Mensagens do WhatsApp

Todos os botões de ação e o widget flutuante utilizam o link da API do WhatsApp.
Para trocar o número ou customizar o texto pré-definido:





Pressione Ctrl + F (ou Cmd + F no Mac) no VS Code.



Procure por: 5513997204589.



Substitua pelo seu código de país + DDD + número de telefone (apenas dígitos).



Para o texto, ajuste o parâmetro ?text=... (usando URL encode se necessário).

2. Substituir Fotos por Imagens Locais

Atualmente, as imagens utilizam URLs otimizadas geradas na plataforma. Caso prefira usar suas próprias fotos tiradas com câmera:





Coloque seus arquivos na pasta assets/images/ (ex: assets/images/pote-classico.jpg).



No HTML correspondente, localize a tag <img> do produto e altere o atributo src:

 <!-- De: -->
 <img src="https://..." alt="Pote Clássico" />
 <!-- Para: -->
 <img src="./assets/images/pote-classico.jpg" alt="Pote Clássico" />

3. Ajustar Preços e Modelos

Os cards de produtos possuem estrutura idêntica e clara:

<div class="product-card ...">
  ...
  <h3 class="font-serif ...">Nome do Modelo</h3>
  <span class="price font-bold ...">R$ 56,00</span>
  ...
</div>

Altere os valores de texto livremente direto no HTML.



🌐 Publicação na Web Gratuita (Hosting)

Esta landing page é 100% estática (não necessita de banco de dados nem servidor backend), o que permite hospedá-la gratuitamente em minutos em serviços como:





Vercel (vercel.com) — Basta arrastar a pasta ou conectar seu repositório GitHub.



Netlify (netlify.com) — Permite "Drag and Drop" da pasta do projeto direto no painel web.



GitHub Pages — Gratuito direto do seu repositório no GitHub.



📄 Direitos e Marca

© ORANDO SENHOR — Receba diariamente amor, fé e gratidão! Todos os direitos reservados.