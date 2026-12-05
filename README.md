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

## ➕ Adding a Project

Add a new object to `utils/Data/projects-data.ts` and give it a unique `id`.
Include the project's name, description, tools, role, code/demo links, date,
image paths, and a `highlights` array describing key features. Put preview
images in `public/` and reference them with paths such as
`/my-project-preview.png`. Use an empty string for links you do not have. The
homepage shows the first three entries; the `/projects` page and project detail
pages include all entries.

---

## 🧪 Environment Variables

Copy `example.env` to `.env.local` for local development. Set up an EmailJS
service and template, then add the service ID, template ID, and public key:

```env
EMAILJS_SERVICE_ID=
EMAILJS_TEMPLATE_ID=
EMAILJS_PUBLIC_KEY=
CONTACT_RECIPIENT_EMAIL=your-email@example.com
```

The contact form sends messages through EmailJS to
`CONTACT_RECIPIENT_EMAIL`. In the EmailJS template, set **To Email** to
`{{to_email}}` and leave CC/BCC recipients empty. The visitor's email is
available to the template as `{{email}}` and can be used as the reply-to
address. The recipient is set by the server, not by the visitor. Add the same
environment variables in Vercel before deploying; do not use a `NEXT_PUBLIC_`
prefix. The form will not send until the EmailJS IDs and key are configured.

---

## 📦 Deployment

deployed [here](https://abdul-basit-portfolio-website.vercel.app/)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 📬 Contact Me

Got a project in mind or just want to say hi?

📧 Contact form messages are sent to the inbox configured by
`CONTACT_RECIPIENT_EMAIL`.
