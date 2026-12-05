# Prompt 2 — Autenticação do Sistema

Agora vamos desenvolver o módulo de autenticação do sistema **Floricultura Flores do Céu**.

O sistema deverá permitir que o administrador ou responsável pela floricultura crie uma conta, realize login e tenha acesso seguro ao painel administrativo.

Utilize o **Neon (PostgreSQL)**, que já está configurado no projeto, como banco de dados principal para armazenar e consultar as informações dos usuários.

**Importante:** Não utilize Supabase em nenhuma parte do projeto. Toda a integração de banco de dados deverá utilizar exclusivamente o Neon.

## Tela de Login

Desenvolva uma tela de login contendo:

- Campo de e-mail.
- Campo de senha.
- Botão "Entrar".
- Link "Não tem conta? Cadastre-se".
- Opção para visualizar ou ocultar a senha.
- Mensagens de validação e erros amigáveis.

## Tela de Cadastro

Desenvolva uma tela de cadastro contendo:

- Campo de nome completo.
- Campo de e-mail.
- Campo de senha.
- Campo de confirmação de senha.
- Botão "Criar conta".
- Link "Já tem conta? Faça login".
- Opção para visualizar ou ocultar a senha.

## Regras importantes

1. Após o cadastro, salvar o nome completo, e-mail e demais informações necessárias do usuário na tabela `usuarios` do banco de dados Neon.

2. Cada usuário deverá possuir um identificador único (ID).

3. Implementar autenticação segura, utilizando senhas armazenadas com hash seguro (bcrypt ou Argon2). Nunca armazenar senhas em texto puro no banco de dados.

4. Após o cadastro bem-sucedido, informar ao usuário que sua conta foi criada e permitir que ele acesse o sistema.

5. Após o login bem-sucedido, redirecionar automaticamente para o dashboard da Floricultura Flores do Céu.

6. Caso o login falhe, apresentar mensagens claras e amigáveis, sem expor informações técnicas ou sensíveis.

7. A senha deverá possuir no mínimo 6 caracteres.

8. Validar se o e-mail informado já está cadastrado antes de criar uma nova conta.

9. Manter a sessão do usuário ativa de maneira segura, permitindo que ele continue conectado mesmo após fechar e abrir novamente o sistema.

10. Implementar proteção das rotas: somente usuários autenticados poderão acessar o dashboard e as demais páginas administrativas.

11. Caso um usuário já esteja autenticado e tente acessar a tela de login ou cadastro, redirecioná-lo automaticamente para o dashboard.

12. Implementar a funcionalidade de logout, permitindo que o usuário encerre sua sessão com segurança.

13. Criar tratamento adequado para erros de conexão com o banco de dados Neon.

14. Todas as operações de autenticação e consultas ao banco de dados deverão ser realizadas pelo backend, nunca expondo credenciais ou a connection string do Neon no frontend.

## Banco de Dados — Neon

Utilize o Neon como banco de dados PostgreSQL.

Criar a tabela `usuarios` com a seguinte estrutura:

- `id`: identificador único (UUID).
- `nome_completo`: nome completo do usuário.
- `email`: endereço de e-mail único.
- `senha_hash`: senha protegida por hash.
- `created_at`: data e horário de criação da conta.
- `updated_at`: data e horário da última atualização.

Criar as restrições necessárias para garantir que não existam usuários duplicados e que os dados sejam armazenados corretamente.

## Stack Tecnológica

- React + Vite.
- Tailwind CSS.
- shadcn/ui.
- TypeScript.
- Neon PostgreSQL como banco de dados.
- Backend para comunicação segura com o Neon.
- API de autenticação integrada ao banco de dados Neon.

## Design e Identidade Visual

Desenvolver uma interface moderna, elegante e profissional, seguindo a identidade visual da **Floricultura Flores do Céu**.

Diretrizes visuais:

- Cores predominantes: verde, branco e tons suaves de rosa.
- Design limpo, delicado e sofisticado.
- Elementos visuais relacionados a flores, natureza e jardinagem.
- Layout responsivo para computadores, tablets e celulares.
- Campos de formulário com bordas suaves e boa legibilidade.
- Botões modernos com efeitos sutis ao passar o mouse.
- Ícones minimalistas relacionados à natureza.

### Identidade da marca

Exibir no topo de ambas as telas a logo ou o nome:

**Floricultura Flores do Céu**

Utilizar uma identidade visual consistente nas telas de login e cadastro.

## Resultado esperado

Ao finalizar, o sistema deverá possuir um módulo de autenticação completo e funcional, integrado ao Neon PostgreSQL, permitindo que os responsáveis pela Floricultura Flores do Céu criem suas contas, façam login, mantenham suas sessões ativas e acessem o painel administrativo com segurança.

**Atenção:** Antes de implementar, verifique a estrutura atual do projeto e as configurações existentes do Neon. Reaproveite o que já estiver configurado, evitando criar conexões duplicadas, substituir configurações existentes ou comprometer funcionalidades já implementadas.