# Josi Decorações - Pegue e Monte sua Festa

Landing page desenvolvida para a **Josi Decorações**, serviço especializado na locação de kits *"Pegue e Monte"* para festas infantis, temáticas e adultas.

🌐 **Deploy / Produção:** [josidecoracoes.vercel.app](https://josidecoracoes.vercel.app)  
🛠️ **Desenvolvido por:** [JR. Silva Dev](https://jrsilvadev.com.br)

---

## Preview

![Preview - Josi Decorações](./assets/image/readme-preview.png)

---

## Funcionalidades & Seções

- **Header sticky & Menu mobile:** navegação por âncoras (*Início*, *Como Funciona*, *Kits*, *Vantagens*, *Dúvidas*), botão de contato no WhatsApp e menu recolhível para telas menores.
- **Hero (`#top`):** chamada principal, localização, CTA para WhatsApp, atalho para o catálogo e composição visual com `josideco_herosection.jpg`.
- **Barra de Benefícios:** 4 destaques (*Decorações completas*, *Economia real*, *Diversos temas* e *Você monta do seu jeito*).
- **Como Funciona (`#como-funciona`):** fluxo em 4 etapas (*01 Escolha o kit*, *02 Reserve a data*, *03 Retire e monte*, *04 Devolva*).
- **Catálogo de Kits (`#kits`):** renderização dinâmica a partir de `KITS_DATA` com filtros por categoria (*Todos*, *Infantil*, *Adulto*, *Menino*, *Menina*, *Econômico*).
- **Modal de Detalhes (`#kitModal`):** exibe foto, badge, valor de locação, lista de itens inclusos, endereço de retirada/devolução e botão direto para consulta de data no WhatsApp (com fechamento por `Esc` ou clique fora).
- **Por que Alugar (`#vantagens`) & Banner WhatsApp:** argumentos da modalidade e bloco de conversão com *float-pulse*.
- **FAQ (`#duvidas`):** acordeão interativo com 4 perguntas frequentes sobre o funcionamento do *Pegue e Monte*.
- **Footer & Botão Flutuante:** links para Instagram (`@josi3.decoracoes`), mapa, navegação e botão fixo de WhatsApp.

---

## Tecnologias Utilizadas

- **HTML5** (estrutura semântica, meta tags de SEO e SVGs *inline*)
- **Tailwind CSS (CDN + `tailwind.config`)** — cores de marca (`brand.dark`, `brand.gold`, `brand.nude`, `brand.peach`, `brand.whatsapp`), sombras customizadas e plugins `forms` / `container-queries`
- **CSS3** — estilos *inline* para tipografia, barra de rolagem customizada, *backdrop-hero* e *scroll-padding-top*
- **JavaScript** — renderização e filtragem de kits, controle do modal, FAQ, menu mobile e integração com `wa.me`
- **GSAP 3.12.2 + ScrollTrigger** — animações de entrada/revelação das seções (`.gsap-section`) e *hover* nos cards
- **Google Fonts** — `Plus Jakarta Sans`, `Playfair Display`, `Caveat` e `Dancing Script`

---

## Estrutura de Arquivos

```text
.
├── index.html
└── assets/
    ├── js/
    │   └── main.js
    └── image/
        ├── josideco_herosection.jpg
        ├── kit_safari.jpg
        ├── kit_princesa.jpg
        ├── kit_cha_revelacao_op1.jpeg
        ├── kit_cha_revelacao_op2.jpeg
        ├── kit_economico1.jpeg
        ├── kit_economico2.jpeg
        ├── kit_economico3.jpeg
        ├── kit_economico4.jpeg
        └── readme-preview.png
````
