# Financial Tracker

Simple financial tracker with a Node.js + Express API, MySQL schema, and a Bootstrap front-end.

Quick start

1. Create a MySQL database or import `models/transaction.sql` into your MySQL server.
2. Copy `.env.example` to `.env` and set your DB credentials.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

5. Open http://localhost:3000 in your browser.

API endpoints

- `GET /api/transactions` - list
- `GET /api/transactions/:id` - get one
- `POST /api/transactions` - create
- `PUT /api/transactions/:id` - update
- `DELETE /api/transactions/:id` - delete

Postman collection: `postman_collection.json` (import into Postman)

## Contributors

- Pooja Chougala
- Roopa Gasti
- Vandana Janoji

- Yogita

