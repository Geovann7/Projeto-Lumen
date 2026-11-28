
<h1 align="center">Lúmen</h1>

<p align="center">
  Sistema Web de Gerenciamento de Metas Acadêmicas
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Projeto-Acadêmico-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/PUCPR-Engenharia%20de%20Software-B91C1C?style=flat-square" />
  <img src="https://img.shields.io/badge/Semestre-2026.1-2563EB?style=flat-square" />
  <img src="https://img.shields.io/badge/Tipo-Full%20Stack-16A34A?style=flat-square" />
</p>

---

## Sobre o projeto

O Lúmen é uma aplicação web desenvolvida no terceiro
semestre do curso de Engenharia de Software da Pontifícia
Universidade Católica do Paraná (PUCPR), durante a disciplina
de Experiência Criativa: Projetando Soluções Computacionais.

O projeto apresenta uma solução digital voltada à organização
e ao gerenciamento de metas acadêmicas, buscando auxiliar
estudantes no planejamento de seus objetivos e atividades.

A aplicação disponibiliza recursos de cadastro, autenticação,
gerenciamento de informações pessoais e operações de criação,
consulta, edição e exclusão de metas.

O sistema integra tecnologias de front-end e back-end,
utilizando um banco de dados relacional para a persistência
das informações.

Sua proposta está relacionada à construção de um Produto
Mínimo Viável (MVP), aplicando conhecimentos de Engenharia
de Software em um contexto acadêmico.

---

## Objetivos

- Desenvolver uma solução computacional voltada à
  organização acadêmica.
- Facilitar o registro e o gerenciamento de metas.
- Implementar interfaces web interativas.
- Desenvolver mecanismos de cadastro e autenticação.
- Integrar front-end, back-end e banco de dados.
- Aplicar operações CRUD.
- Trabalhar com comunicação cliente-servidor.
- Consolidar conhecimentos de desenvolvimento Full Stack.
- Relacionar a implementação aos conceitos de planejamento,
  requisitos e desenvolvimento de software.

---

## Funcionalidades

### Cadastro de estudantes

- Cadastro de nome e sobrenome.
- Registro de matrícula acadêmica.
- Registro do curso.
- Cadastro de telefone.
- Cadastro de e-mail e senha.
- Validação do domínio de e-mail institucional
  `@pucpr.edu.br`.

### Autenticação

- Login com e-mail institucional e senha.
- Validação dos dados informados.
- Autenticação por meio de sessões PHP.
- Redirecionamento para a página de metas.
- Encerramento da sessão (logout).

### Gerenciamento de metas

- Cadastro de novas metas.
- Definição de título e descrição.
- Definição de uma data para a meta.
- Listagem das metas cadastradas.
- Edição das informações.
- Exclusão de metas.
- Atualização dinâmica da interface.
- Persistência das informações no banco de dados.

### Gerenciamento de conta

- Consulta dos dados cadastrados.
- Edição de informações pessoais.
- Alteração de senha.
- Exclusão da conta.
- Encerramento da sessão.

---

## Operações CRUD

O sistema implementa operações fundamentais de
manipulação de dados.

| Operação | Descrição |
|----------|-----------|
| Create | Cadastro de usuários e metas |
| Read | Consulta de dados e listagem de metas |
| Update | Atualização de informações e metas |
| Delete | Exclusão de metas e contas |

---

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| HTML5 | Estruturação das páginas web |
| CSS3 | Estilização e identidade visual |
| JavaScript | Interatividade e manipulação do DOM |
| PHP | Processamento de requisições no servidor |
| MySQL | Persistência de dados |
| MySQLi | Comunicação entre PHP e MySQL |
| Bootstrap 5 | Componentes e organização visual |
| Bootstrap Icons | Ícones da interface |
| Font Awesome | Recursos visuais |
| Fetch API | Comunicação assíncrona |
| JSON | Troca de informações entre cliente e servidor |
| Git e GitHub | Controle de versão do código-fonte |

---

## Arquitetura da aplicação

O Lúmen utiliza uma arquitetura cliente-servidor,
organizada em três componentes principais:

### Front-end

Responsável pela apresentação das interfaces, interação
com os usuários, preenchimento de formulários e
visualização das metas.

### Back-end

Responsável pelo processamento das requisições,
autenticação, gerenciamento de sessões e execução
das operações relacionadas ao banco de dados.

### Banco de dados

Responsável pelo armazenamento das informações dos
usuários e das metas cadastradas.

```text
Usuário
   │
   ▼
Interface Web
(HTML, CSS e JavaScript)
   │
   ▼
Requisições HTTP / Fetch API
   │
   ▼
Servidor PHP
   │
   ▼
Banco de Dados MySQL
```

---

## Estrutura do projeto

```text
Projeto-Lumen/
│
├── home/
│   ├── index.html
│   ├── index_cad.html
│   ├── metas.html
│   └── usuario.html
│
├── img/
│   └── Logotipos, imagens e ícones
│
├── js/
│   ├── index.js
│   ├── index_cad.js
│   ├── metas.js
│   └── usuario.js
│
├── php/
│   ├── cadastro.php
│   ├── conexao.php
│   ├── editar_usuario.php
│   ├── excluir_usuario.php
│   ├── login.php
│   ├── logout.php
│   ├── metas.php
│   ├── mostrarU_a.php
│   ├── tipagem.php
│   ├── usuario_dados.php
│   ├── usuario_logado.php
│   └── verificar.php
│
├── style/
│   ├── metas.css
│   ├── style.css
│   └── usuario.css
│
├── teste_projeto3.sql
└── README.md
```

---

## Banco de dados

O sistema utiliza um banco de dados relacional
denominado `teste_projeto3`.

### Tabela `usuario`

Responsável pelo armazenamento das informações
cadastrais dos estudantes.

| Campo | Descrição |
|-------|-----------|
| id_usuario | Identificador do usuário |
| nome_usuario | Nome |
| sobrenome_usuario | Sobrenome |
| matricula_usuario | Matrícula acadêmica |
| curso_usuario | Curso |
| telefone_usuario | Telefone |
| email_usuario | E-mail institucional |
| senha_usuario | Senha |
| data_usuario | Data de cadastro |

### Tabela `metas`

Responsável pelo armazenamento das metas.

| Campo | Descrição |
|-------|-----------|
| id | Identificador da meta |
| usuario_id | Identificador do usuário associado |
| titulo | Título da meta |
| descricao | Descrição |
| data_meta | Data definida para a meta |
| criado_em | Data de criação |
| atualizado_em | Data de atualização |

O script SQL para criação do banco de dados e de suas
tabelas está disponível no arquivo `teste_projeto3.sql`.

Na versão acadêmica atual, a associação das metas utiliza
um identificador fixo de usuário. A vinculação individual
à conta autenticada constitui uma melhoria futura.

---

## Como executar o projeto

### Pré-requisitos

- PHP 8.0 ou superior.
- Extensão MySQLi habilitada.
- MySQL ou MariaDB.
- XAMPP, Laragon ou WampServer.
- Navegador web.

### 1. Obtenha o projeto

Clone o repositório:

```bash
git clone https://github.com/Geovann7/Projeto-Lumen.git
```

Ou utilize a opção Download ZIP do GitHub.

### 2. Configure o servidor local

Coloque a pasta do projeto no diretório do servidor web.

Para o XAMPP:

```text
C:\xampp\htdocs\Projeto-Lumen
```

Inicie os serviços Apache e MySQL.

### 3. Configure o banco de dados

Acesse o phpMyAdmin:

```text
http://localhost/phpmyadmin
```

Importe o arquivo:

```text
teste_projeto3.sql
```

O script contém os comandos de criação do banco de
dados `teste_projeto3` e das tabelas necessárias.

### 4. Configure a conexão

Acesse o arquivo:

```text
php/conexao.php
```

Verifique as configurações do servidor, usuário,
senha e nome do banco de dados.

Utilize as credenciais do seu ambiente local.
Não publique senhas reais no repositório.

### 5. Acesse a aplicação

Abra o navegador e acesse:

```text
http://localhost/Projeto-Lumen/home/index.html
```

Para testar o cadastro, utilize informações fictícias
e um endereço de e-mail com o domínio `@pucpr.edu.br`.

---

## Metodologia de desenvolvimento

A disciplina de Experiência Criativa contempla a
concepção de soluções computacionais por meio de
práticas de planejamento, desenvolvimento colaborativo
e evolução incremental de software.

Entre os conceitos abordados na disciplina estão:

- Scrum.
- Product Backlog.
- Product Backlog Building (PBB).
- Histórias de usuários (User Stories).
- Critérios de aceite.
- Planejamento de Sprints.
- Engenharia de Requisitos.
- Modelagem de soluções computacionais.
- Controle de versão.
- Produto Mínimo Viável (MVP).
- Avaliação de produtos de software.

Esses conhecimentos compõem o contexto acadêmico
no qual o projeto Lúmen foi desenvolvido.

---

## Aprendizados adquiridos

O desenvolvimento do projeto possibilitou a aplicação
de conhecimentos relacionados a:

- Desenvolvimento Full Stack.
- Construção de interfaces web.
- Integração entre cliente e servidor.
- Manipulação do DOM.
- Requisições HTTP assíncronas.
- Comunicação por meio de JSON.
- Persistência de dados em bancos relacionais.
- Implementação de operações CRUD.
- Autenticação e gerenciamento de sessões.
- Utilização de consultas SQL preparadas.
- Organização e estruturação de código-fonte.
- Controle de versão com Git e GitHub.

---

## Contexto acadêmico

| Informação | Descrição |
|------------|-----------|
| Instituição | Pontifícia Universidade Católica do Paraná |
| Escola | Escola Politécnica |
| Curso | Engenharia de Software |
| Disciplina | Experiência Criativa: Projetando Soluções Computacionais |
| Período | 3º semestre |
| Ano letivo | 2026/1 |
| Professor | Giulio Domenico Bordin |

### Resultados de aprendizagem

**RA1 — Análise, modelagem e planejamento**

Representação dos cenários de negócio por meio
de modelos e especificações, considerando o
gerenciamento da evolução do projeto.

**RA2 — Desenvolvimento de produtos de software**

Construção de produtos de software a partir das
especificações, aplicando padrões, boas práticas
de programação e testes.

---

<p align="center">
  Transformando objetivos em conquistas por meio da tecnologia.
</p>
