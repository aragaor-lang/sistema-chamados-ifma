<<<<<<< HEAD
# Sistema de Gerenciamento de Chamados — IFMA

Projeto acadêmico de um sistema web para abertura e acompanhamento de chamados de suporte técnico.

## Tecnologias

- Next.js 15 com App Router
- TypeScript
- Tailwind CSS 4
- shadcn/ui (estrutura de configuração e componentes no padrão shadcn)
- Better Auth (autenticação por e-mail e senha)
- Prisma ORM 6 + SQLite
- Zod (validação dos dados)

## Requisitos

- Node.js 20.9 ou superior
- npm
- Git (para publicar no GitHub)

## Como executar localmente

1. Baixe/clonar o repositório e abra a pasta no VS Code.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env` na raiz, copiando `.env.example`. Para desenvolvimento local, os valores podem ser:

   ```env
   DATABASE_URL="file:./dev.db"
   BETTER_AUTH_SECRET="coloque-uma-chave-aleatoria-com-no-minimo-32-caracteres"
   BETTER_AUTH_URL="http://localhost:3000"
   ```

   Gere uma chave segura com `npx auth@latest secret` ou use uma string aleatória longa. Não publique o `.env` no GitHub.

4. Crie as tabelas e gere o Prisma Client:

   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. Crie os usuários iniciais (administrador e técnico):

   ```bash
   npm run db:seed
   ```

6. Inicie o sistema:

   ```bash
   npm run dev
   ```

7. Acesse http://localhost:3000.

## Contas para demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador | admin@ifma.local | Admin123! |
| Técnico | tecnico@ifma.local | Tecnico123! |

O solicitante pode ser criado pela tela **Criar uma conta**. Todas as contas novas começam com o perfil solicitante. O administrador pode alterar o perfil em **Usuários**.

> Troque as senhas das contas de demonstração antes de qualquer publicação pública. Essas credenciais são somente para apresentação local.

## Funcionalidades

- Cadastro, login e logout com Better Auth.
- Dashboard com total de chamados e quantidade por status.
- Abertura, listagem, visualização, edição e exclusão de chamados.
- Status: aberto, em andamento e concluído.
- Prioridade: baixa, média e alta.
- Filtros por título, status e prioridade.
- Atribuição de técnico (administrador).
- Gerenciamento de perfis de usuário (administrador).
- Banco SQLite persistente em arquivo local.

## Regras de acesso implementadas

- **Solicitante:** enxerga somente os chamados que abriu. Pode cadastrar chamados, mas não editar, alterar status ou excluir.
- **Técnico:** enxerga somente os chamados atribuídos a ele e pode editar os dados e atualizar o status desses chamados.
- **Administrador:** enxerga todos os chamados, pode criar, editar, atribuir técnico, atualizar status, excluir chamados e alterar os perfis dos usuários.

As verificações são feitas no servidor nas páginas e ações, além dos controles visuais da interface.

## Banco de dados

O banco fica no arquivo `prisma/dev.db` durante o desenvolvimento. Para visualizar as tabelas:

```bash
npx prisma studio
```

Se quiser começar do zero, pare o servidor, apague `prisma/dev.db` e execute novamente `npx prisma db push` e `npm run db:seed`.

## Publicar no GitHub

1. Crie um repositório público no GitHub, por exemplo `sistema-chamados-ifma`.
2. Na pasta do projeto, abra o terminal e execute:

   ```bash
   git init
   git add .
   git commit -m "Projeto inicial do sistema de chamados"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/sistema-chamados-ifma.git
   git push -u origin main
   ```

3. Confira no site do GitHub se os arquivos e o README apareceram. O arquivo `.env` e o banco local não devem ser enviados.

## Roteiro sugerido para o vídeo (até 3 minutos)

- **0:00–0:20:** apresentar o objetivo e as tecnologias.
- **0:20–0:45:** entrar como solicitante, abrir um chamado e mostrar que ele aparece na listagem.
- **0:45–1:20:** sair e entrar como técnico; mostrar os chamados atribuídos e atualizar um status.
- **1:20–2:10:** entrar como administrador; mostrar o dashboard, todos os chamados, atribuição de técnico e gerenciamento de usuários.
- **2:10–2:40:** mostrar os filtros e a interface em uma tela menor/responsiva.
- **2:40–3:00:** mostrar rapidamente o README e encerrar.

## Observações para a apresentação

- Explique que Better Auth cuida da autenticação e das sessões.
- Explique que o Prisma faz a comunicação com o SQLite.
- Mostre que o papel do usuário é consultado no servidor antes de permitir operações.
- Mostre a persistência: crie um chamado, atualize a página e confirme que ele continua salvo.
- Não apresente as contas de demonstração como contas reais.
=======
# sistema-chamados-ifma
>>>>>>> c339d5daf488ae0383d2f22bdf405ba704cdd788
