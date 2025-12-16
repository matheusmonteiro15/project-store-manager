# Store Manager API 🏪

Este projeto consiste em uma API RESTful para gerenciamento de vendas e produtos, desenvolvida seguindo a arquitetura **MSC (Model-Service-Controller)**.

O sistema permite criar, visualizar, atualizar e excluir (CRUD) produtos e vendas, garantindo a integridade dos dados e regras de negócio.

## 🚀 Tecnologias e Ferramentas

*   **Node.js** & **Express**: Base da aplicação.
*   **MySQL**: Banco de dados relacional (driver `mysql2`).
*   **Docker** & **Docker Compose**: Containerização para facilitar o deploy e execução.
*   **Arquitetura MSC**: Separação clara de responsabilidades (Model, Service, Controller).
*   **Testes**:
    *   **Mocha, Chai, Sinon**: Testes unitários e de integração.
    *   **NYC**: Cobertura de testes.
    *   **Stryker**: Testes de mutação.
*   **Joi**: Validação de dados de entrada.

## ⚙️ Funcionalidades

*   📁 **Gerenciamento de Produtos**: CRUD completo.
*   🛒 **Gerenciamento de Vendas**: Registro de vendas de múltiplos produtos.
*   ✅ **Validações**: Middlewares para garantir dados consistentes.
*   🐳 **Ambiente Docker**: Configuração pronta para rodar o banco e a API em containers.
