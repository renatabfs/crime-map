# CrimeMap

> **Visualize. Analise. Entenda.**

O **CrimeMap** é uma plataforma de visualização e análise de dados de criminalidade no Brasil. O projeto permite explorar o mapa do país, consultar indicadores por estado e município, comparar diferentes regiões e visualizar os dados de forma mais clara e interativa.

A aplicação utiliza dados oficiais do **Ministério da Justiça e Segurança Pública (MJSP) / Sinesp VDE** combinados com dados populacionais do **IBGE**, permitindo também a visualização de taxas por 100 mil habitantes.

<p align="center">
  <a href="https://renatabfs.github.io/crime-map/">
    <strong>🚀 Acessar o CrimeMap</strong>
  </a>
</p>

---

## 📸 Preview

### Dashboard

<img src="docs/screenshots/dashboard.png" alt="CrimeMap — Dashboard" width="100%">

### Análises

<img src="docs/screenshots/analytics.png" alt="CrimeMap — Análises" width="100%">

### Fontes de dados

<img src="docs/screenshots/data.png" alt="CrimeMap — Fontes de dados" width="100%">

### Sobre o projeto

<img src="docs/screenshots/aboutproject.png" alt="CrimeMap — Sobre o projeto" width="100%">

---

## 🎯 Objetivo

O CrimeMap foi desenvolvido para facilitar a exploração e interpretação de dados de criminalidade no Brasil.

A proposta é transformar grandes conjuntos de dados em informações mais fáceis de visualizar, permitindo identificar diferenças entre estados e municípios, comparar indicadores e observar sua distribuição geográfica.

Em vez de trabalhar apenas com tabelas e números isolados, o projeto utiliza mapas, gráficos, rankings e indicadores para oferecer uma visão mais intuitiva dos dados.

---

## ✨ Funcionalidades

- 🗺️ Visualização geográfica dos dados de criminalidade;
- 🇧🇷 Exploração por estado e município;
- 🔎 Busca por estados, municípios e indicadores;
- 📊 Rankings e comparações entre estados;
- 📈 Visualização de indicadores por meio de gráficos;
- 🔥 Modo de mapa de calor;
- 📉 Comparação entre valores absolutos e taxas;
- 👥 Utilização de dados populacionais para cálculo de taxas;
- 📋 Catálogo de indicadores oficiais;
- 📚 Informações sobre as fontes e metodologia dos dados;
- 🌓 Suporte a tema claro e escuro;
- 📱 Interface adaptada para diferentes tamanhos de tela.

---

## 📊 Dados

O CrimeMap utiliza dados oficiais para construir suas visualizações e análises.

### MJSP / Sinesp VDE

Os dados de criminalidade são provenientes do **Ministério da Justiça e Segurança Pública (MJSP)**, por meio do **Sinesp VDE**, utilizando a base consolidada de 2025.

A base disponibiliza indicadores de criminalidade em diferentes níveis de agregação, incluindo dados estaduais e municipais.

### IBGE

Os dados populacionais utilizados pelo CrimeMap são provenientes do **Instituto Brasileiro de Geografia e Estatística (IBGE)**.

A população é utilizada, entre outras finalidades, para o cálculo de taxas por 100 mil habitantes.

### Cobertura atual

- **27 Unidades da Federação**
- **5.571 municípios**
- **24 indicadores estaduais**
- **10 indicadores municipais**
- **Ano-base atual: 2025**

Os dados são processados por um pipeline de ETL antes de serem utilizados pela aplicação.

---

## 📐 Métricas

O CrimeMap permite visualizar os indicadores utilizando diferentes formas de comparação.

### Valores absolutos

Representam a quantidade registrada para determinado indicador, como:

- vítimas;
- ocorrências;
- quantidade em kg, quando aplicável.

### Taxas

Quando aplicável, os dados podem ser apresentados como **taxas por 100 mil habitantes**.

A utilização de taxas permite uma comparação mais adequada entre regiões com populações diferentes.

> **Importante:** valores ausentes nos dados oficiais são tratados como indisponíveis e não são automaticamente convertidos em zero.

---

## 🏗️ Pipeline de dados

Os dados oficiais utilizados pela aplicação passam por uma etapa de processamento antes de serem disponibilizados para o frontend.

```text
Banco VDE 2025.xlsx
        │
        ▼
┌──────────────────────────┐
│  Pipeline de ETL         │
│  build-sinesp-dataset    │
└────────────┬─────────────┘
             │
             ├──────────────► Dados estaduais
             │
             ├──────────────► Dados municipais
             │
             ├──────────────► População IBGE
             │
             └──────────────► Catálogo de indicadores
                              │
                              ▼
                       CrimeMap Frontend
```

O pipeline realiza validações, associação dos municípios aos códigos do IBGE, processamento dos indicadores e geração dos arquivos utilizados pela aplicação.

---

## 🛠️ Tecnologias

### Frontend

- **React**
- **TypeScript**
- **Vite**

### Mapas e visualização

- **React Leaflet**
- **Leaflet**
- **Leaflet.heat**
- **Recharts**
- **Lucide React**

### Dados

- **MJSP / Sinesp VDE**
- **IBGE**
- **Node.js** para o pipeline de processamento

---

## 📁 Estrutura do projeto

```text
crime-map/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── docs/
│   └── screenshots/
│       ├── aboutproject.png
│       ├── analytics.png
│       ├── data.png
│       └── dashboard.png
│
├── public/
│
├── scripts/
│   └── build-sinesp-dataset.ts
│
├── src/
│   ├── components/
│   ├── data/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── App.css
│
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Executando localmente

### Pré-requisitos

- Node.js
- npm

### Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/renatabfs/crime-map.git
cd crime-map
npm install
```

### Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, abra o endereço informado pelo Vite no navegador.

### Build

Para gerar a versão de produção:

```bash
npm run build
```

---

## 🔄 Atualização dos dados

O processamento dos dados oficiais é realizado pelo script:

```text
scripts/build-sinesp-dataset.ts
```

O pipeline transforma a base bruta do Sinesp VDE e os dados populacionais do IBGE nos arquivos estruturados utilizados pelo CrimeMap.

A base bruta utilizada no processamento não faz parte do bundle público da aplicação.

---

## 🌐 Deploy

O projeto é publicado como uma aplicação estática utilizando **GitHub Pages**.

O processo de deploy é automatizado por **GitHub Actions** após alterações na branch principal.

---

## 📚 Fontes

- Ministério da Justiça e Segurança Pública — Sinesp VDE
- Instituto Brasileiro de Geografia e Estatística — IBGE

As informações sobre as fontes, cobertura, indicadores e metodologia também estão disponíveis na própria aplicação, na seção **Fontes de dados**.

---

## 👩‍💻 Desenvolvimento

O CrimeMap é um projeto desenvolvido por **Renata Beatriz**.

O projeto foi criado com o objetivo de explorar visualização de dados, desenvolvimento frontend, processamento de dados públicos e representação geográfica de informações de criminalidade.
