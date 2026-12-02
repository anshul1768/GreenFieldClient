# 🌿 GreenField – Real Estate Website

A modern and responsive real estate platform built using React.js, Vite and Tailwind CSS. GreenField provides an elegant interface for discovering properties, exploring projects and connecting with real estate businesses.

🔗 **Live Demo:** https://green-field-client.vercel.app/

## ✨ Features

- Modern and responsive landing page
- Premium hero section and property showcase
- Property/project listing
- Detailed property pages
- Property image galleries
- WhatsApp integration
- Direct call functionality
- Customer enquiry forms
- Site visit booking
- Admin dashboard
- Lead management interface
- Responsive layouts

## 🛠️ Tech Stack

- React.js 19
- Vite
- Tailwind CSS 4
- React Router
- Axios
- Lucide React

## 📁 Project Structure

```text
GreenFieldClient/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── admin/
│   │   └── leads/
│   ├── config/
│   ├── layouts/
│   ├── pages/
│   │   ├── admin/
│   │   └── project/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Getting Started

### Prerequisites
- Node.js
- npm

### Installation

```bash
git clone https://github.com/anshul1768/GreenFieldClient
cd GreenFieldClient
npm install
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8706
```

### Run Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## 🚀 Deployment

The frontend is deployed on Vercel.

1. Import the GitHub repository into Vercel.
2. Configure `VITE_API_URL`.
3. Deploy the application.

## 🔗 Related Repository

**Backend:** https://github.com/anshul1768/GreenField_Server

## 👨‍💻 Developer

Developed as part of the GreenField Real Estate Management Platform.





# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
