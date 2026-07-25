# Usman Khan — Portfolio

A modern, responsive personal portfolio website for **Usman Khan**, a software developer specializing in Flutter, JavaScript, and Node.js. Built with React, TypeScript, Tailwind CSS, and Vite, featuring smooth animations powered by Motion.

## ✨ Features

- **Hero section** with an animated, typewriter-style rotating tagline
- **About** section highlighting focus areas and availability status
- **Skills** grid covering languages, frontend, backend, tools, WordPress/CMS, and core CS concepts
- **Experience / Learning Journey** timeline
- **Projects** showcase with GitHub repo and live demo links
- **GitHub Stats** section
- **Contact** section for getting in touch
- Fully responsive, dark-themed UI with smooth scroll animations

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animation:** Motion (Framer Motion)
- **Icons:** Lucide React
- **Backend/Server:** Express
- **AI Integration:** Google GenAI SDK (`@google/genai`)

## 📂 Project Structure

```
Usman-Khan-Portfolio/
├── public/                 # Static assets (images, etc.)
├── src/
│   ├── components/         # Page sections (Hero, About, Skills, Projects, etc.)
│   ├── lib/                 # Utility functions
│   ├── App.tsx              # Root application component
│   ├── main.tsx              # App entry point
│   ├── types.ts              # Shared TypeScript types
│   └── index.css             # Global styles
├── metadata.json           # App metadata
├── package.json
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/usman-383/Usman-Khan-Portfolio.git
   cd Usman-Khan-Portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set the `GEMINI_API_KEY` in a `.env.local` file if you're using the Google GenAI integration:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

### Available Scripts

| Command           | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Start the local development server   |
| `npm run build`    | Build the app for production         |
| `npm run preview`  | Preview the production build locally |
| `npm run lint`     | Type-check the project with `tsc`    |
| `npm run clean`    | Remove the `dist` build folder       |

## 📬 Contact

Feel free to reach out via the contact section on the site, or connect on [GitHub](https://github.com/usman-383).

## 📄 License

This project is open source and available for personal/portfolio reference. Feel free to fork it for inspiration — please avoid copying content verbatim.
