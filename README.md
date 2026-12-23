# Josi Decorações - Pegue e Monte sua Festa

Landing page desenvolvida para a **Josi Decorações**, serviço especializado na locação de kits *"Pegue e Monte"* para festas infantis, temáticas e adultas.

🌐 **Deploy / Produção:** [josidecoracoes.vercel.app](https://josidecoracoes.vercel.app)  
🛠️ **Desenvolvido por:** [JR. Silva Dev](https://jrsilvadev.com.br)

---

## Preview

![Preview - Josi Decorações](./assets/image/readme-preview.png)

---

## Funcionalidades & Seções

- **Header sticky & Menu mobile:** navegação por âncoras (*Início*, *Como Funciona*, *Kits*, *Vantagens*, *Dúvidas*), botão de contato no WhatsApp e menu recolhível para telas menores[cite: 7, 8].
- **Hero (`#top`):** chamada principal, localização, CTA para WhatsApp, atalho para o catálogo e composição visual com `josideco_herosection.jpg`[cite: 7].
- **Barra de Benefícios:** 4 destaques (*Decorações completas*, *Economia real*, *Diversos temas* e *Você monta do seu jeito*)[cite: 7].
- **Como Funciona (`#como-funciona`):** fluxo em 4 etapas (*01 Escolha o kit*, *02 Reserve a data*, *03 Retire e monte*, *04 Devolva*)[cite: 7].
- **Catálogo de Kits (`#kits`):** renderização dinâmica a partir de `KITS_DATA` com filtros por categoria (*Todos*, *Infantil*, *Adulto*, *Menino*, *Menina*, *Econômico*)[cite: 7, 8].
- **Modal de Detalhes (`#kitModal`):** exibe foto, badge, valor de locação, lista de itens inclusos, endereço de retirada/devolução e botão direto para consulta de data no WhatsApp (com fechamento por `Esc` ou clique fora)[cite: 7, 8].
- **Por que Alugar (`#vantagens`) & Banner WhatsApp:** argumentos da modalidade e bloco de conversão com *float-pulse*[cite: 7].
- **FAQ (`#duvidas`):** acordeão interativo com 4 perguntas frequentes sobre o funcionamento do *Pegue e Monte*[cite: 7, 8].
- **Footer & Botão Flutuante:** links para Instagram (`@josi3.decoracoes`), mapa, navegação e botão fixo de WhatsApp[cite: 7].

---

## Tecnologias Utilizadas

- **HTML5** (estrutura semântica, meta tags de SEO e SVGs *inline*)[cite: 7]
- **Tailwind CSS (CDN + `tailwind.config`)** — cores de marca (`brand.dark`, `brand.gold`, `brand.nude`, `brand.peach`, `brand.whatsapp`), sombras customizadas e plugins `forms` / `container-queries`[cite: 7]
- **CSS3** — estilos *inline* para tipografia, barra de rolagem customizada, *backdrop-hero* e *scroll-padding-top*[cite: 7]
- **JavaScript** — renderização e filtragem de kits, controle do modal, FAQ, menu mobile e integração com `wa.me`[cite: 7, 8]
- **GSAP 3.12.2 + ScrollTrigger** — animações de entrada/revelação das seções (`.gsap-section`) e *hover* nos cards[cite: 7]
- **Google Fonts** — `Plus Jakarta Sans`, `Playfair Display`, `Caveat` e `Dancing Script`[cite: 7]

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
