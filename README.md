## Quantomega

**Quantomega** é uma ferramenta visual para entender, na prática, a diferença entre:

- **Velocidade contratada x velocidade real de download**
- **Unidades de marketing (MB, GB) x unidades reais usadas por sistemas operacionais (MiB, GiB)**

O app é totalmente client‑side, focado em uma experiência moderna, escura (dark) e responsiva.

---

### Funcionalidades

- **Conversor de unidades**
  - Converte valores em diversas unidades: `Mb`, `MB`, `Gb`, `GB`, `MiB`, `GiB`, `Kb`, `KB`, `TB`, `TiB`, `b`, `B`.
  - Mostra lado a lado:
    - **Marketing (Decimal / Base 10)**
    - **Windows / Real (Binário / Base 2)**
  - Evidencia porque um HD de “1 TB” aparece com ~931 GiB no Windows.

- **Estimador de download**
  - Calcula **velocidade real de download em MB/s** a partir da velocidade em Mbps.
  - Estima o **tempo de download** de um arquivo informando tamanho e unidade (MB / GB).
  - Exibe analogias amigáveis (ex.: *um episódio de série*, *um filme completo*, etc).

- **Exemplos prontos**
  - Cartões com exemplos comuns (filme HD, filme 4K, jogo AAA, jogo indie, música MP3, app mobile, backup 1TB, etc).
  - Para cada exemplo, o app estima o tempo de download com base na velocidade informada.

- **UI/UX**
  - Layout escuro com tipografia inspirada em dashboards de rede.
  - Conteúdo centralizado na tela.
  - Animações sutis na troca de abas e elementos.
  - **Favicon personalizado** em `public/favicon.png`.

---

### Tecnologias usadas

- **React** 19
- **Vite** 7
- **ESLint** 9 (configuração básica para React)

---

### Como rodar o projeto

Pré‑requisitos:

- Node.js (versão LTS recomendada)
- npm (ou outro gerenciador compatível)

Passos:

```bash
git clone <url-do-repo>
cd quantomega
npm install
npm run dev
```

Depois de rodar `npm run dev`, acesse no navegador:

```text
http://localhost:5173/
```

---

### Scripts disponíveis

- **`npm run dev`**: inicia o servidor de desenvolvimento com Vite.
- **`npm run build`**: gera a build de produção em `dist/`.
- **`npm run preview`**: serve localmente a build de produção.
- **`npm run lint`**: roda o ESLint no código do projeto.

---

### Estrutura básica

Principais arquivos e pastas:

- `src/App.jsx` — componente principal com as abas **Conversor**, **Download** e **Exemplos**, além do tema global.
- `src/main.jsx` — ponto de entrada React que renderiza o `App`.
- `public/favicon.png` — favicon do app.
- `index.html` — HTML raiz usado pelo Vite.

---

### Ideias futuras

- Suporte a mais unidades (ex.: Gbps, TiB/s).
- Modo claro/opções de temas.
- Exportar resultados (PDF/imagem) para compartilhar simulações.
- Internacionalização (ex.: versão em inglês).


# quantomega
