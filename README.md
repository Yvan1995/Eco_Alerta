# EcoDenúncia 2.0

Plataforma comunitária para monitoramento, denúncia e acompanhamento de limpeza de focos de descarte irregular de resíduos urbanos.

## Funcionalidades

- **Mapa Interativo e Modo Lista**: Visualização geográfica das ocorrências com marcadores personalizados no Leaflet (mapa CartoDB/OpenStreetMap), além de alternância para visualização em lista.
- **Filtros e Busca**: Filtragem rápida por status (`Todos`, `Pendentes`, `Em Análise`, `Limpos`) e busca por endereço, título ou categoria.
- **Criação de Denúncias**: Formulário para registrar novos focos com upload de imagem, seleção de categoria (`Entulho`, `Eletrônicos`, `Orgânico`, `Outros`), preenchimento de endereço e captura opcional de coordenadas via geolocalização do navegador.
- **Detalhes e Confirmação de Limpeza**: Modal com linha do tempo do progresso (`Registrado`, `Em Análise`, `Limpo`), curtidas nas ocorrências e botão para confirmar a limpeza do local.
- **Gamificação**: Acúmulo de **Pontos Eco** ao registrar denúncias (`+50 pts`) e confirmar limpezas (`+25 pts`), acompanhamento de nível no perfil e celebração visual com confete.
- **Modo Claro/Escuro e Persistência Local**: Alternância de tema na barra superior e salvamento automático do estado no `localStorage`.

## Tecnologias Utilizadas

- **React 18**
- **Vite 6**
- **Tailwind CSS 3**
- **Leaflet** e **React-Leaflet**
- **Canvas Confetti**
- **Google Fonts** (`Plus Jakarta Sans` e `Material Symbols Outlined`)

## Estrutura do Projeto

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── BottomNavBar.jsx
    │   ├── LeafletMap.jsx
    │   ├── NotificationsModal.jsx
    │   ├── ReportDetailModal.jsx
    │   ├── Toast.jsx
    │   └── TopAppBar.jsx
    ├── context/
    │   └── AppContext.jsx
    └── views/
        ├── CreateReportView.jsx
        ├── LoginView.jsx
        ├── MapView.jsx
        └── ProfileView.jsx
```

## Como Executar Localmente

### Pré-requisitos

- **Node.js 18+** e **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
cd SEU_REPOSITORIO

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Outros scripts disponíveis:

```bash
# Gerar build de produção
npm run build

# Visualizar o build de produção localmente
npm run preview
```

## Aviso de Demonstração

Este projeto é um protótipo front-end de demonstração. Autenticação, notificações e persistência de denúncias são simuladas localmente no navegador por meio do `localStorage`, sem necessidade de servidor backend, banco de dados ou chaves de API.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais informações.
