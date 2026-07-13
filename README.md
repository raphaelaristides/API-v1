# API-v1

Projeto de automação de testes para API utilizando **Cypress**, com foco em organização, reutilização de código e validação de respostas HTTP.

## Objetivo

Este projeto foi desenvolvido para validar endpoints de uma API REST através de testes automatizados, aplicando boas práticas como separação de responsabilidades, centralização de validações e reutilização de comandos.

---

## Tecnologias

- Cypress
- JavaScript
- Node.js
- Chai Assertions (nativo do Cypress)

---

## Estrutura do projeto

```
cypress
├── e2e
│   └── customers.cy.js
├── fixtures
│   └── test.data.js
├── support
│   ├── api
│   │   └── customersService.js
│   ├── validators
│   │   ├── customerValidator.js
│   │   └── responseValidator.js
│   ├── commands.js
│   ├── e2e.js
│   └── api.constants.js
server
├── package.json
├── server.js
└── swaggerConfig.js
```

---

## O que foi desenvolvido

Durante o desenvolvimento foram implementados:

- Estrutura inicial do projeto utilizando Cypress.
- Organização dos testes seguindo separação por responsabilidades.
- Camada de Services para centralizar chamadas da API.
- Camada de Validators para validação das respostas.
- Fixtures para armazenamento dos dados utilizados nos testes.
- Commands customizados do Cypress.
- Constantes centralizadas para facilitar manutenção.
- Cenários automatizados para os endpoints da API.
- Validação dos códigos HTTP esperados.
- Validação da estrutura do payload retornado pela API.

---

## Validações implementadas

Atualmente o projeto possui validações como:

- Status HTTP 200
- Status HTTP 400
- Estrutura do objeto retornado
- Existência de propriedades obrigatórias
- Validação de paginação
- Validação da lista de clientes

---

## Arquitetura

O projeto foi organizado seguindo um modelo em camadas:

```
Teste (E2E)
      │
      ▼
Service
      │
      ▼
API
      │
      ▼
Validators
```

Essa abordagem facilita:

- manutenção;
- reutilização de código;
- legibilidade;
- escalabilidade do projeto.

---

## Como executar

Instale as dependências:

```bash
npm install
```

Execute os testes:

```bash
npx cypress open
```

ou em modo headless:

```bash
npx cypress run
```

---

## Inteligência Artificial

Durante o desenvolvimento foi utilizado um **Agent de IA** como apoio para acelerar a construção do projeto.

O Agent foi utilizado para:

- analisar os arquivos de documentação (`.md`);
- compreender a estrutura esperada da API;
- gerar a organização inicial do projeto;
- sugerir dependências necessárias;
- criar a estrutura de pastas;
- auxiliar na implementação dos cenários de testes;
- gerar os arquivos de Service, Validators e Commands seguindo uma arquitetura modular.

Após a geração inicial, os códigos foram revisados, ajustados e integrados ao projeto para garantir aderência aos requisitos e boas práticas de automação de testes.

---

## Boas práticas utilizadas

- Separação de responsabilidades
- Reutilização de código
- Arquitetura em camadas
- Dados externos utilizando Fixtures
- Validações centralizadas
- Código modular
- Facilidade de manutenção
- Escalabilidade para novos cenários

---

## Próximos passos

- Implementar testes negativos adicionais
- Cobrir novos endpoints
- Integrar execução em pipeline CI/CD
- Gerar relatórios de execução
- Adicionar cobertura para testes de contrato

---

## Autor

Raphaela Aristides
