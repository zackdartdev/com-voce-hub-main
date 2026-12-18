# Grupo Com Você · Company website

A React and TypeScript website. [Index.tsx](src/pages/Index.tsx) brings together business areas, partnerships and contact information. React Hook Form and Zod validate submissions before calling Supabase. Use Node.js and npm. Open the URL printed by the development server.

## Terminal

Run these commands from the repository root.

```sh
npm ci
# Build before starting the development server
npm run build
npm run dev
```

## Development notes

Start with the Branches component when adding a business area. If it requires a new contact subject, update the validation schema and check the payload in [Contact.tsx](src/components/Contact.tsx).

### Trace a contact request

1. The browser validates the fields.
2. The client calls `send-contact-email`. The implementation lives in [supabase/functions](supabase/functions/).
3. If the function fails, compare the payload field names with its contract. If the Network panel shows no request, start with form validation.

```sh
# Locate the integration point and run the linter
git grep -n send-contact-email -- src/components/Contact.tsx
npm run lint
```

Vite serves the frontend. The remote function runs separately. Use dummy data and keep administrative credentials out of the client.
