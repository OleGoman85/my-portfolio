# Oleg Goman — Portfolio

A personal portfolio and digital business card presenting my experience in **leadership, security, and software development**.

The project brings together my professional background, education at Hive Helsinki, software projects, and supporting credentials in a single-page website available in **Finnish and English**.

## Professional profile

My background combines hands-on operational responsibility with technical problem-solving:

- **Leadership and operations** — experience leading multicultural teams of up to 50 people, coordinating personnel, and managing restaurant operations.
- **Security** — experience in regulated environments, passenger ships, events, and customer-facing security roles.
- **Software development** — Hive Helsinki education with a foundation in C and C++, alongside web and mobile projects using TypeScript, React, React Native, and Node.js.

## Website content

The portfolio includes an introduction, three areas of expertise, a career timeline, selected software projects, and a technology overview. Education and security credentials are presented alongside recommendations and links to supporting PDF documents. A contact section provides direct access to email, phone, GitHub, and LinkedIn.

Featured software projects include **SportBody**, a sports event application, and **CarePing**, a safety and medication reminder application. Both are presented as projects in development, alongside work completed at Hive Helsinki.

## Experience and design

- Finnish and English versions with a remembered language preference
- Responsive layout for desktop and mobile screens
- Sticky navigation, section highlighting, and smooth scrolling
- Mobile navigation menu
- Dark theme with restrained accent colours and a profile portrait
- Subtle entrance animations and hover effects
- Semantic markup, visible keyboard focus, a skip link, and reduced-motion styles

## Technology

The website is built with **Next.js 15**, **React 19**, and **TypeScript**, using the Next.js App Router. Styling uses custom CSS, responsive media queries, and CSS custom properties, with Tailwind CSS 4 integrated into the stylesheet pipeline. **Framer Motion** provides animations, and **React Icons** supplies Remix icons.

## Architecture

The interface is organised into individual section components with shared heading and animation components. A dedicated hook manages language selection, navigation, and menu state.

Finnish and English content lives in separate typed modules, while contact and document links are centralised. This separates the page content from its presentation and interaction logic.

## Running locally

Requires Node.js 22+ and npm. No environment variables or external services are required to run the website.

```bash
git clone https://github.com/OleGoman85/my-portfolio.git
cd my-portfolio
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). In this project, `npm start` and `npm run dev` both launch the development server with automatic updates when files are saved. Run one server at a time; press `Ctrl+C` to stop it.

### Production preview

Stop the development server, then build and serve the production version:

```bash
npm run build
npm run start:prod
```

The production server uses the latest build and does not automatically apply source changes.

### Code checks

```bash
npm run lint
```

The production build also checks TypeScript types.

## Author

**Oleg Goman** · Helsinki, Finland

[GitHub](https://github.com/OleGoman85) · [LinkedIn](https://www.linkedin.com/in/oleg-goman-aa3ba075/)
