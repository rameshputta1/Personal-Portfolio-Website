# 🌐 Ramesh Putta — Personal Portfolio

Welcome to my **developer portfolio** built with **Next.js 15**, **Tailwind CSS**, and modern web tools. This site showcases my journey, skills, and projects — all wrapped in a sleek, animated, and responsive UI.

---

## 📸 Screenshot

## ![Homepage preview](public/Website-overview.png)

## 🚀 Live Demo

🔗 [Visit Portfolio Website](https://abdul-basit-portfolio-website.vercel.app/)

---

## 🧠 Tech Stack

- ⚡ **Framework**: [Next.js 15](https://nextjs.org/)
- 🎨 **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- 🧩 **Animations**: [Lottie React](https://www.npmjs.com/package/lottie-react)
- 📧 **Contact**: [EmailJS](https://www.emailjs.com/) integration
- 📦 **PWA Ready**: Uses [`@ducanh2912/next-pwa`](https://www.npmjs.com/package/@ducanh2912/next-pwa)
- 🔐 **reCAPTCHA v3**: [Google reCAPTCHA](https://www.npmjs.com/package/react-google-recaptcha)
- 🧠 **Icons**: [Lucide](https://lucide.dev/), [React Icons](https://react-icons.github.io/)
- ✅ **Prettier + ESLint**: Enforced code style & formatting
- 🧪 **Husky**: Git hooks for pre-commit checks

---

## 📁 Folder Structure

```
ghost-oo5-personal-portfolio-website/
├── public/                  # Static assets, Lottie, images, icons
├── src/app/
│   ├── components/          # Reusable UI & page sections
│   ├── pages/               # Page-specific components (About, Projects, etc.)
│   ├── css/                 # Custom CSS (e.g., card effects)
│   ├── fonts/               # Custom fonts
├── utils/                   # Helper functions & data (skills, projects, etc.)
├── .husky/                  # Git pre-commit hook
├── tailwind.config.ts       # Tailwind theme configuration
├── next.config.ts           # Next.js + PWA configuration
```

---

## 🛠️ Getting Started

### 1. Clone this repo

```bash
git clone https://github.com/your-username/your-portfolio.git
cd your-portfolio
```

### 2. Install dependencies

```bash
pnpm install
# or
npm install
# or
yarn install
```

### 3. Run the development server

```bash
pnpm dev
# or
npm run dev
```

Then visit: [http://localhost:3000](http://localhost:3000)

---

## 🧪 Environment Variables

Add these variables to `.env.local` for local development:

```env
EMAILJS_SERVICE_ID=
EMAILJS_TEMPLATE_ID=
EMAILJS_PUBLIC_KEY=
CONTACT_RECIPIENT_EMAIL=
```

The contact form submits to a server route. Set `CONTACT_RECIPIENT_EMAIL` to
your private inbox in local `.env.local` and Vercel environment settings; do not
add it to a `NEXT_PUBLIC_` variable. In the EmailJS template, set **To Email**
to `{{to_email}}` and leave CC/BCC recipients empty. The recipient is assigned
by the server and is not accepted from the visitor's form submission. If these
settings are missing, the endpoint rejects submissions instead of sending them
to an unknown recipient.

---

## 📦 Deployment

deployed [here](https://abdul-basit-portfolio-website.vercel.app/)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 📬 Contact Me

Got a project in mind or just want to say hi?

📧 Professional email can be added to `utils/Data/PersonalData.ts` when available.

```

```
