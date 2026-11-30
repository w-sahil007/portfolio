# Sahil Gupta, portfolio

My developer portfolio, built as a small full stack app: a React front end, an Express API and a PostgreSQL database that stores messages from the contact form.

![Portfolio, light theme](docs/light.png)
![Portfolio, dark theme](docs/dark.png)

## Features

- One page with Projects, Skills, About and Contact
- Light and dark themes. It follows the device setting and remembers the visitor's choice
- A contact form that goes from the browser to Express and into PostgreSQL
- Spam protection with a hidden field for bots, validation on both the client and the server, and a limit of 3 messages per visitor per hour. Visitor addresses are stored only as a salted hash
- Projects are served by the API, with a built-in copy as a fallback
- Responsive layout, keyboard focus styles, and reduced motion support

## Tech stack

| Part | Tools |
| --- | --- |
| Front end | React 19, Vite, Tailwind CSS 4, plain JavaScript |
| Back end | Node.js, Express 5 |
| Database | PostgreSQL (Neon) with the `pg` driver |
| Hosting | Vercel |

## API

| Method and path | What it does |
| --- | --- |
| `GET /api/health` | Reports that the API is running and whether the database is connected |
| `GET /api/projects` | Returns the projects shown on the page |
| `POST /api/contact` | Validates and saves a contact message |

## Project structure

```
api/        Vercel entry that re-exports the Express app
server/     Express app and database code
src/        React app (components, hooks, content, styles)
test/       API and validation tests
public/     Static files, including the CV
docs/       Screenshots used in this README
```

## Run it locally

Requires Node.js 20.12 or newer.

```bash
git clone https://github.com/w-sahil007/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:5173. The API runs inside the same dev server.

To save contact messages, create a `.env` file next to `package.json`:

```
DATABASE_URL=your PostgreSQL connection string
CONTACT_SALT=any long random text
```

Without `DATABASE_URL` the site still works, and the contact form shows my email address instead of saving the message.

## Tests

```bash
npm test
```

The tests cover validation, the API routes, rate limiting and the site's writing style rules. To include the real database tests, set `TEST_DATABASE_URL` to an empty PostgreSQL database first.

## Deployment

The site is deployed on Vercel. `vercel.json` sends `/api/*` requests to the Express app, and the `DATABASE_URL` and `CONTACT_SALT` environment variables are set in the Vercel project. The `messages` table is created automatically when the first message arrives.

## Other projects

- [AI-Solutions](https://github.com/w-sahil007/ai-solutions): Django company website with an admin panel and an AI chatbot ([live](https://ai-solutions-amber.vercel.app/))
- [PetCare](https://github.com/w-sahil007/PetCare-Android-App): native Android app for pet care, built in Java with Firebase

## Contact

Sahil Gupta, Chitwan, Nepal
wgsahil007@gmail.com | +977-9845214115 | [github.com/w-sahil007](https://github.com/w-sahil007)
