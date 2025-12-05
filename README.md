### 2. Frontend (Nuxt) — Booking UI

Build a single-page form that connects to your backend.

**Requirements:**

- Form with inputs: service, health professional, date, email
- Submit to backend endpoint
- Show confirmation message on success
- Use TypeScript
- Fetch list of services & professionals (either from JSON or API)

**Documentation:**

- How to run it
- How to configure the API base URL (e.g., via `.env`)

**Styling/UI:**

- Minimal styling is fine — this is not a design test
- You choose how to manage form state & data fetching

---

## 🧠 What We Look For

We’ll review your:

- **Code quality & structure**
- **Clarity of logic and validation**
- **Use of Laravel/Nuxt best practices**
- **Commit hygiene & README clarity**
- **Pragmatic use of the stack — not overcomplicated**

---

## 💡 Optional Tips

- Use `.env` to separate config
- Use Laravel’s built-in tools for validation/mail/etc.
- Hardcode JSON if API for services/doctors is too much overhead
- Keep it simple but thoughtful — it doesn’t have to be “production-ready”

---

## 🔒 Constraints

- No Auth
- No external services (no live email, no third-party APIs)

# Implementation

![img.png](img.png)
Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
bun install
```

```bash
cp .env.example .env
```


## Development Server

Start the development server on `http://localhost:3000`:

```bash
bun run dev
```

## Production

Build the application for production:

```bash
bun run build
```

Locally preview production build:

```bash
bun run preview
```
