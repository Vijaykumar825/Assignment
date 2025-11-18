# Simple To-Do CRUD API (Backend)

A minimal Node.js (Express) API for managing todos with local JSON file storage. Suitable for quick demos or small projects.

## Features

- GET/POST/PUT/DELETE for `/todos`
- Local JSON persistence (`data/todos.json`)
- Input validation
- `completed: boolean` field
- Proper status codes and JSON responses

## Quick Start

1. Install dependencies

```bash
npm install
```

2. Run the server

```bash
npm start
```

3. Server will start on `http://localhost:3000`

## API

- GET `/todos`
- POST `/todos`
  - body: `{ "title": "Task title", "completed": false }`
- PUT `/todos/:id`
  - body: any of `{ "title": "New title", "completed": true }`
- DELETE `/todos/:id`

### Examples

```bash
# Create
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'

# List
curl http://localhost:3000/todos

# Update (mark completed)
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete
curl -X DELETE http://localhost:3000/todos/1
```

## Project Structure

```
/backend
  ├─ src
  │  ├─ app.js
  │  ├─ store.js
  │  └─ routes
  │     └─ todos.js
  ├─ data
  │  └─ todos.json
  ├─ package.json
  └─ README.md
```

Note: For the final submission, your repository should look like:

```
/dsa
/frontend
/backend
```

This folder is the `/backend`. You can add sibling `/frontend` and `/dsa` folders at the repo root.

## Deployment (Optional)

- You can deploy to Render/Railway/Cyclic.
- Set the start command to `npm start` and ensure port comes from `PORT` env var (already supported).

## License

MIT
