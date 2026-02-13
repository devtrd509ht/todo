# todo

Created with [Kickpress CLI](https://github.com/clebertmarctyson/kickpress) ☕

A production-ready Express.js API with TypeScript, Prisma ORM, and best practices built-in.

## 🚀 Getting Started

### ⚠️ Important: Approve Native Builds (pnpm only)

Before running the project, you need to approve native dependencies:

```bash
pnpm approve-builds
# Select: better-sqlite3 (press space, then enter)
```

This is a one-time setup required by pnpm for native dependencies.

---

### 1. Install Dependencies

Dependencies should already be installed. If not, run:

```bash
pnpm install
```

### 2. Setup Database

```bash
# Generate Prisma Client
pnpm db:generate

# Push schema to database
pnpm db:push
```

### 3. Start Development Server

```bash
pnpm dev
```

Your API is now running at `http://localhost:3000`! 🎉

## 📋 Available Commands

### Development
- `pnpm dev` - Start development server with hot reload

### Build
- `pnpm build` - Compile TypeScript to JavaScript
- `pnpm start` - Start production server

### Database Management
- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:push` - Push schema changes to database
- `pnpm db:migrate` - Create a new migration
- `pnpm db:studio` - Open Prisma Studio (database GUI)

## 🎯 Generate Resources

Kickpress can generate complete CRUD resources for any entity:

```bash
# Generate everything (routes, controller, model, types, HTTP requests)
npx kickpress make user resources
npx kickpress gen post resources     # Short alias

# Generate individual components
npx kickpress make user model
npx kickpress make user controller
npx kickpress make user routes
```

**Available aliases:**
- `make` / `m` / `gen` / `g` / `generate`

## 📁 Project Structure

```
todo/
├── src/
│   ├── index.ts           # Main entry point
│   ├── lib/
│   │   └── prisma.ts      # Prisma client
│   ├── controllers/                  # Request handlers
│   ├── models/                       # Database operations
│   ├── routes/                       # Express routes
│   ├── types/                        # TypeScript types
│   ├── middlewares/
│   │   └── error.middleware.ts
│   ├── config/                       # Configuration
│   └── utils/                        # Utilities
├── prisma/
│   ├── schema.prisma                 # Database schema
│   └── migrations/                   # Database migrations
├── requests/                         # HTTP test files
├── .env                              # Environment variables
├── tsconfig.json                     # TypeScript config
└── package.json
```

## 🧪 Testing Your API

Each generated resource includes an `.http` file for testing. Use [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension in VS Code:

1. Open `requests/user.http`
2. Click "Send Request" above any request
3. View response in VS Code

Or use curl:

```bash
# Get all users
curl http://localhost:3000/users

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

## 📝 Environment Variables

Edit `.env` to configure your application:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
```

## 🛠️ Technology Stack

- **Express.js** - Fast, minimalist web framework
- **TypeScript** - Type-safe JavaScript
- **tsx** - TypeScript execution engine
- **Prisma** - Next-generation ORM
- **SQLite** - Default database (easily swappable)
- **express-async-handler** - Async error handling

## 📚 Learn More

- [Kickpress Documentation](https://github.com/clebertmarctyson/kickpress#readme)
- [Express.js Docs](https://expressjs.com/)
- [Prisma Docs](https://www.prisma.io/docs)
- [TypeScript Docs](https://www.typescriptlang.org/)

## 🐛 Troubleshooting

### Port already in use
Change the port in `.env`:
```env
PORT=3001
```

### Prisma Client errors
Regenerate the Prisma client:
```bash
pnpm db:generate
```

### Module not found errors (pnpm)
Make sure you've approved native builds:
```bash
pnpm approve-builds
# Select: better-sqlite3
```

## 💬 Support

- 🐛 [Report Issues](https://github.com/clebertmarctyson/kickpress/issues)
- 💡 [Request Features](https://github.com/clebertmarctyson/kickpress/issues/new)
- 📧 Email: contact@marctysonclebert.com

---

Made with ☕ and ❤️ by [Marc Tyson CLEBERT](https://www.marctysonclebert.com)
