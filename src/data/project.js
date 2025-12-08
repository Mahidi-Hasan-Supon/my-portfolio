
import Project1 from "../assets/homehero.png";
import warmpaws from '../assets/project2.PNG'

const projects = [
  {
  id: "vibe-hero",
  name: "Vibe — HouseHold Services (Hero Project)",
  image: Project1, // replace with your project screenshot in public/assets
  tech: [
    "React (Vite)",
    "Tailwind CSS",
    "React Router",
    "Firebase Auth (Client)",
    "Context API",
    "Node.js",
    "Express",
    "MongoDB (Mongoose)",
    "JWT Authentication"
  ],
  description:
    "Vibe (HouseHold Services) is a full-stack service marketplace built as a React + Vite frontend with a Node/Express + MongoDB backend. Users can browse services, view details, register/login (email + Google), book services, and manage their own bookings. The UI prioritizes responsive design and smooth interactions using Tailwind and Framer Motion where appropriate.",
  live: "https://spontaneous-entremet-ea19f6.netlify.app/",
  clientRepo: "https://github.com/Mahidi-Hasan-Supon/hero-clint",
  serverRepo: "https://github.com/Mahidi-Hasan-Supon/hero-server",
  challenges:
    "Implemented secure authentication flows (Firebase on client for OAuth & email/password, and JWT-protected API endpoints on the server). Ensuring consistent protected routes and UX for logged-in vs guest users was tricky. Also balancing realtime UX (toasts, loaders) while handling slow network responses and designing booking workflows that prevent duplicate bookings required careful state management.",
  future:
    "Add role-based admin panel (manage services & bookings), implement pagination and search for services, add automated tests (unit + integration), integrate a proper payment gateway for paid bookings, containerize the backend (Docker) and add CI/CD pipeline for automatic deploys. Improve image optimization and add SSR/SEO improvements for better discoverability."
},
{
  id: "warmpaws-cat",
  name: "WarmPaws — Cat Care Services",
  image: warmpaws, // এই screenshot public/assets এ রাখো
  tech: [
    "React",
    "Tailwind CSS",
    "React Router",
    "Firebase Auth",
    "Context API",
    "Node.js",
    "Express",
    "MongoDB",
    "JWT Authentication"
  ],
  description:
    "WarmPaws is a full-stack cat care services platform. Users can explore available cat services, register/login, book appointments, and manage their bookings. The UI is fully responsive and optimized for a smooth user experience with React and Tailwind.",
  live: "https://peppy-meerkat-629553.netlify.app/",
  clientRepo: "https://github.com/Mahidi-Hasan-Supon/WarmPaws-Cat.git",
  challenges:
    "Implementing authentication securely with Firebase on the client, and JWT-protected backend endpoints. Ensuring booking workflows are smooth, avoiding duplicate bookings, and handling dynamic state updates across pages.",
  future:
    "Add admin dashboard to manage services & bookings, integrate payment gateway for paid services, add notifications for users, and optimize image loading for performance."
},

];
export default projects