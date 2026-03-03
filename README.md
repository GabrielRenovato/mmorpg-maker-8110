# mmorpg-maker-8110

## 🎯 Objetivo do Projeto
Faça uma engine de geração de jogos mmorpg 2d, pensa que essa engine até o cara mais burro do mundo tem que conseguir fazer um mmorpg nela, quero todas as funcionalidades necessarias pra se criar um mmorpg 2d, se baseie em engines existentes. a e a linguagem de scripts tem que ser typescript 

## 🧠 Project Memory (Contexto para a IA)
Este arquivo serve como a memória central do projeto. **Sempre que você (IA) adicionar uma nova rota, serviço ou alterar a arquitetura principal, você DEVE atualizar este arquivo.**

### 🛠️ Stack Tecnológica
- Framework: AnalogJS v1.0 + Angular 18+
- Backend: API Routes (h3) + Prisma ORM (SQLite)
- Roteamento: File-based routing (src/app/pages)
- Estilização: Tailwind CSS 3
- Arquitetura: Standalone Components, Signals, Control Flow (@if, @for)

### 📂 Páginas e Rotas Atuais
- `index`
- `landing`
- `dashboard`
- `editor/[projectId]`


### 🔌 Endpoints de API
- `/api/v1/auth/login.post`
- `/api/v1/auth/register.post`
- `/api/v1/projects.get`
- `/api/v1/projects.post`
- `/api/v1/projects/[id].get`
- `/api/v1/projects/[id].put`
- `/api/v1/assets/upload.post`

### 📝 Regras do Projeto
- Componentes devem usar `export default class`.
- O HTML NUNCA deve ser misturado no TypeScript.
- Todas as variáveis do template devem ser declaradas no .ts.
