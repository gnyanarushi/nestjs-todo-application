# Nest.js Todo Application

A simple Todo application built with Nest.js, TypeScript, and Prisma ORM.

## Features

- Create, read, update, and delete todos
- RESTful API endpoints
- Data persistence with Prisma and a relational database
- Modular architecture with DTOs and services

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- A supported database (e.g., PostgreSQL, MySQL, SQLite)

### Installation

```bash
npm install
```

### Database Setup

1. Configure your database connection in `prisma/schema.prisma`.
2. Run migrations to set up the database schema:

```bash
npx prisma migrate dev
```

### Running the Application

```bash
npm run start:dev
```

The server will start on `http://localhost:3000`.

### API Endpoints

- `GET /todos` - List all todos
- `GET /todos/:id` - Get a specific todo
- `POST /todos` - Create a new todo
- `PATCH /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo

### Project Structure

```
src/
  app.controller.ts
  app.service.ts
  prisma/
    prisma.service.ts
  todos/
    todos.controller.ts
    todos.service.ts
    dto/
      createtodo.dto.ts
      gettodo.dto.ts
      updatetodo.dto.ts
      todo.responsedto.ts
prisma/
  schema.prisma
  migrations/
```

### Testing

```bash
npm run test
```