# Portfolio Website

React SSR portfolio website with a Hono API for contact form submissions.

Prerequisites:

- [Vercel CLI](https://vercel.com/docs/cli) installed globally
- PostgreSQL database with a `DATABASE_URL`

Environment variables:

```
DATABASE_URL=postgres://user:password@host:5432/database
CONTACT_ADMIN_TOKEN=replace-with-a-long-random-token
CORS_ORIGINS=http://localhost:5173,https://your-portfolio-domain.com
```

`CORS_ORIGINS` is optional. If omitted, the API reflects the request origin.

Database:

The contact table is created automatically when a contact route is used. The SQL is also available at:

```
migrations/001_create_contact_messages.sql
```

API routes:

- `GET /api/health`
- `POST /api/contact`
- `GET /api/contact` with admin token
- `GET /api/contact/:id` with admin token
- `PATCH /api/contact/:id/status` with admin token
- `DELETE /api/contact/:id` with admin token

Create a contact message:

```
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "subject": "Portfolio inquiry",
    "message": "I would like to talk about a project.",
    "source": "portfolio-contact-form"
  }'
```

List messages:

```
curl http://localhost:3000/api/contact \
  -H "Authorization: Bearer $CONTACT_ADMIN_TOKEN"
```

Update message status:

```
curl -X PATCH http://localhost:3000/api/contact/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $CONTACT_ADMIN_TOKEN" \
  -d '{"status":"read"}'
```

To develop locally:

```
pnpm install
vc dev
```

```
open http://localhost:3000
```

To build locally:

```
pnpm install
vc build
```

To deploy:

```
pnpm install
vc deploy
```

To typecheck:

```
pnpm run typecheck
```
