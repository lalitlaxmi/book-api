# Book API

RESTful web service built with Node.js, Express.js and MongoDB (Mongoose).

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and put your MongoDB Atlas URI in it
3. `npm run dev` (or `npm start`)

## Endpoints
| Method | URL | Description |
|---|---|---|
| POST | /api/books | Create a book |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |

Sample body:
```json
{ "title": "Clean Code", "author": "Robert Martin", "price": 499, "genre": "Tech" }
```

## Deploy (Render)
Build command `npm install`, start command `npm start`, add env var `MONGO_URI`.

Live URL: _add your Render URL here_
