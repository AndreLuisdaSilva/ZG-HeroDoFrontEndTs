# Linketinder - Plataforma de Conexão Profissional

Uma aplicação de página única (SPA) construída com TypeScript puro, desenhada para ser uma plataforma inteligente que conecta candidatos a vagas de emprego e empresas a talentos qualificados.

A aplicação simula um ambiente real com dados mockados, gerenciamento de estado centralizado e renderização dinâmica de componentes, tudo sem o uso de frameworks de front-end.

---

## Funcionalidades Implementadas

*   **Arquitetura MVC-like:** O código é organizado de forma clara nas camadas de **Controller** (`app.ts`), **View** (`uiManager.ts`) e **Service/Model** (`stateManager.ts` e modelos de dados), facilitando a manutenção e escalabilidade.
*   **Perfis Duplos:** Interfaces distintas e ricas em funcionalidades para os dois principais atores da plataforma:
    *   **Perfil da Empresa:**
        *   Visualização de todos os candidatos cadastrados em uma tabela informativa.
        *   Funcionalidade para excluir candidatos.
        *   **Dashboard de Skills:** Um gráfico de barras dinâmico (criado com Chart.js) que exibe a distribuição de competências entre os candidatos, oferecendo insights valiosos para a contratação.
    *   **Perfil do Candidato:**
        *   Exibição de uma lista de vagas de emprego disponíveis, com detalhes como descrição, requisitos e localização.
        *   Botão para se candidatar a vagas (atualmente com um alerta de confirmação).
*   **Gerenciamento de Estado Centralizado:** Uma classe `StateManager` controla todos os dados da aplicação (candidatos, empresas, vagas), garantindo que a UI sempre reflita o estado atual dos dados.
*   **Navegação Robusta:** Um sistema de roteamento customizado que permite a navegação fluida entre as diferentes telas da aplicação sem recarregar a página.
*   **Carregamento de Dados Mockados:** A aplicação é inicializada com um conjunto rico de dados de simulação, permitindo o teste e a demonstração imediata de todas as funcionalidades.

---

## Tecnologias Utilizadas

*   **TypeScript:** Garante um código mais seguro, legível e manutenível através da tipagem estática.
*   **HTML5 & CSS3:** Para a estruturação semântica e estilização moderna da interface.
*   **Chart.js:** Biblioteca utilizada para criar o gráfico de competências, transformando dados brutos em visualizações interativas.
*   **Vite:** Utilizado como servidor de desenvolvimento e para compilar o código TypeScript para o navegador.

---

## Como Executar o Projeto

1.  **Clonar o repositório** (se aplicável).
2.  **Instalar as dependências:**
    ```bash
    npm install
    ```
3.  **Executar o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
4.  Abra seu navegador e acesse o endereço local fornecido pelo Vite (geralmente `http://localhost:5173`).
André Luis da Silva