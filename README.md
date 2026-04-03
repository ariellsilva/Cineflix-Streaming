# 🎬 Cineflix

O **Cineflix** é uma plataforma web responsiva de catálogo de filmes e séries, desenvolvida para proporcionar uma experiência visual imersiva e organizada aos usuários. O projeto foca em design moderno, interatividade e adaptação total para dispositivos móveis.

---

## 🚀 Funcionalidades

* **Banner Dinâmico (Slider):** Destaques rotativos de lançamentos com botões de chamada para ação (CTA) para trailers.
* **Filtros de Categoria:** Navegação rápida por gêneros como Horror, DC, Romance, Desenhos, Marvel e Aventura.
* **Catálogo por Temáticas:** Seções organizadas, incluindo "Filmes para toda a família".
* **Cards de Elenco:** Exibição de atores e atrizes com rolagem lateral (scroll horizontal) otimizada para mobile.
* **Modais de Trailer:** Visualização de trailers diretamente na plataforma através de janelas `dialog` com vídeos incorporados do YouTube.
* **Páginas de Biografia:** Detalhamento sobre grandes nomes do cinema, como Ryan Reynolds.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica do conteúdo.
* **CSS3:** Estilização avançada com foco em:
    * **Flexbox:** Para alinhamento e distribuição de elementos.
    * **Media Queries:** Garantindo a responsividade em telas de até 820px.
    * **Transforms & Positioning:** Uso de `absolute`, `relative` e `translate` para centralização e efeitos visuais.
    * **Box-sizing:** Padronização do modelo de caixa para evitar quebras de layout.
* **JavaScript (Iniciando):** Lógica para controle do slider e abertura dos modais de vídeo.

---

## 📱 Responsividade

O projeto foi testado e otimizado para diversos dispositivos (iPhone 12 Pro, Galaxy S20, iPad, etc.) utilizando a ferramenta **Responsively App**. 

As principais adaptações mobile incluem:
* Redimensionamento de fontes e botões para melhor legibilidade.
* Ajuste de `padding` e `margin` para evitar o vazamento de conteúdo.
* Otimização do menu de filtros para exibição fixa no topo (sticky/fixed).

---

🗄️ Persistência de Dados (Backend as a Service)
O projeto utiliza o Firebase para o gerenciamento de informações sensíveis e armazenamento de dados dos usuários, garantindo segurança e escalabilidade:

Firebase Authentication: Responsável pelo fluxo de cadastro e login, utilizando o método de autenticação por E-mail e Senha.

Cloud Firestore: Banco de dados NoSQL utilizado para armazenar perfis de usuários, preferências e metadados de cadastro de forma estruturada.

Segurança: Implementação de regras de segurança para garantir que os dados dos usuários sejam protegidos e acessíveis apenas por proprietários autorizados.

---

## 📸 Demonstração

O site conta com uma interface escura (dark mode) que destaca os pôsteres dos filmes e as fotos dos atores, mantendo a identidade visual clássica de serviços de streaming.

## 👩‍💻 Autora

Desenvolvido como parte dos estudos de **Ciência da Computação**, focando em boas práticas de Front-end e UX Design.
