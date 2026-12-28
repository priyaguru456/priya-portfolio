# Priya Guru — 3D Software Engineer Portfolio

Interactive, responsive 3D personal portfolio for **Priya Guru**, Software Engineer & Full-Stack Developer at PractoMind, Bhubaneswar, Odisha.

> **Zero Database Architecture:** Contact form submissions are validated and delivered directly to the configured email inbox via Nodemailer/SMTP. Nothing is persisted in any database or file storage.

## Project Structure

```
priya-portfolio/
├── frontend/                 # React + Vite + TypeScript + Tailwind CSS v4 + Three.js / R3F
│   ├── public/
│   │   ├── favicon.svg
│   │   └── Priya-Guru-Resume.pdf
│   ├── src/
│   │   ├── components/       # Navbar, Footer, MagneticButton, SectionHeading, Mockups, Modal
│   │   ├── sections/         # Hero, About, Experience, Projects, Skills, Education, Contact
│   │   ├── three/            # Lazy-loaded 3D laptop sculpture, fallback, error boundary
│   │   ├── data/             # Structured portfolio & project data
│   │   ├── hooks/            # Active section, reduced motion, device capability
│   │   └── services/         # Contact form API client
│   ├── .env.example
│   └── vercel.json
└── backend/                  # Node.js + Express 5 + TypeScript + Nodemailer + Zod
    ├── src/
    │   ├── config/           # Environment parsing & validation
    │   ├── schemas/          # Zod contact validation + header-injection guard
    │   ├── services/         # Nodemailer SMTP delivery + sanitized HTML template
    │   ├── middleware/       # Rate limiter & centralized error handler
    │   ├── controllers/      # Contact request controller
    │   ├── routes/           # Express routes
    │   ├── app.ts
    │   └── server.ts
    ├── tests/                # Vitest + Supertest integration & unit tests
    ├── .env.example
    └── render.yaml
```

## Local Development

### 1. Backend API

```bash
cd backend
cp .env.example .env   # Configure MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS, CONTACT_RECEIVER
npm install
npm run dev            # http://localhost:5000
```

Health check: `GET http://localhost:5000/api/health`

Contact endpoint: `POST http://localhost:5000/api/contact`

Run build & tests:

```bash
npm run build
npm test
```

### 2. Frontend App

```bash
cd frontend
cp .env.example .env   # Set VITE_API_BASE_URL=http://localhost:5000/api for local dev
npm install
npm run dev            # http://localhost:5173
```

Run build & lint:

```bash
npm run build
npm run lint
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Example | Description |
| --- | --- | --- |
| `PORT` | `5000` | HTTP server port |
| `NODE_ENV` | `production` | Runtime environment |
| `FRONTEND_URL` | `https://your-domain.vercel.app` | Allowed CORS origin(s), comma-separated |
| `MAIL_HOST` | `smtp.gmail.com` | SMTP server host |
| `MAIL_PORT` | `587` | SMTP port (`587` STARTTLS / `465` SSL) |
| `MAIL_USER` | `your_email@gmail.com` | SMTP username |
| `MAIL_PASS` | `your_app_password` | Gmail App Password (16 characters, with 2-Step Verification enabled) |
| `CONTACT_RECEIVER` | `priyaguru389@gmail.com` | Destination inbox for portfolio inquiries |

> Never commit `.env` files to GitHub.

### Frontend (`frontend/.env`)

| Variable | Example | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `https://your-backend.onrender.com/api` | Base URL of the deployed backend API |

## Contact Integrations

- **Email delivery**: `POST /api/contact` validates inputs with Zod, checks the hidden anti-spam honeypot field, applies IP rate limiting, escapes HTML, strips header control characters, sets `Reply-To` to the sender's email, and dispatches a styled HTML + plain-text email via Nodemailer.
- **Call Me**: `tel:+919692343743`
- **WhatsApp Me**: Official `https://wa.me/919692343743` link with a prefilled professional message.
- **Email Me**: `mailto:priyaguru389@gmail.com` plus a one-click Copy Email button.
- **Resume Download**: Serves `/Priya-Guru-Resume.pdf` from `frontend/public/Priya-Guru-Resume.pdf`. Replace that file anytime with an updated PDF of the same name to keep the resume current.

## Production Deployment

### Backend (Render / Railway)

1. Push the repository to GitHub (when ready).
2. Create a Web Service pointing to `backend/` (or use `backend/render.yaml`).
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Health check path: `/api/health`
3. Add all environment variables from `backend/.env.example`.

### Frontend (Vercel)

1. Import the repository in Vercel and set **Root Directory** to `frontend`.
2. Framework preset: `Vite`.
3. Set `VITE_API_BASE_URL` to your deployed backend URL ending in `/api`.
4. Deploy. Update backend `FRONTEND_URL` with the resulting Vercel URL so CORS allows requests.
5. Submit a real test inquiry from the deployed site and verify it arrives in `priyaguru389@gmail.com` (and verify **Reply** routes to the sender).
