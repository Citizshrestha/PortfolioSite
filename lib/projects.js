// Single source of truth for the project showcase (home #work section and /work page).
// media: { video, poster } plays a muted loop; { image } shows a still.
// links: omit a key to hide that button.
export const projects = [
  {
    id: "stayhaven",
    title: "StayHaven",
    tag: "Full-stack · Hotel platform",
    description:
      "A multi-property hospitality platform for Nepal: guests discover and book hotels, order room service or dine-in through QR codes, and pay with Khalti, eSewa or bank transfer. Hotels run it through dedicated super admin, front desk, kitchen and waiter dashboards.",
    techDescription:
      "Built with React, Vite, Tailwind CSS, Node.js, Express.js and MongoDB, with real-time Socket.IO order tracking and staff messaging, JWT auth with refresh rotation, Google OAuth, Cloudinary uploads and Docker deployment.",
    media: { video: "/assets/projects/stayhaven.mp4", poster: "/assets/projects/stayhaven-poster.webp" },
    links: { live: "https://stay-haven-eight.vercel.app/", github: "https://github.com/Citizshrestha/StayHaven" },
  },
  {
    id: "deessa",
    title: "deessa Foundation",
    tag: "Client work · Non-profit",
    description:
      "The official website of deessa Foundation, a Nepal non-profit supporting autistic children and their families: programs, events, podcasts, volunteer sign-ups and online donations, managed through an admin CMS.",
    techDescription:
      "Built with Next.js, React, Tailwind CSS and Supabase powered by PostgreSQL, with Stripe donations and a rich-text admin editor.",
    media: { image: "/assets/projects/deessa.webp" },
    links: { live: "https://www.deessafoundation.com/" },
  },
  {
    id: "mindsnap",
    title: "MindSnap",
    tag: "Full-stack · Social platform",
    description:
      "MindSnap is a next-generation social media web app focused on creativity, privacy, and meaningful engagement — free from intrusive algorithms and cluttered interfaces.",
    techDescription:
      "This project highlights my skills in React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB, featuring JWT authentication, story sharing, real-time messaging, and customizable user profiles.",
    media: { video: "/assets/1019.mp4", poster: "/assets/mindsnapPic.png" },
    links: { github: "https://github.com/Citizshrestha/mindsnap" },
    note: "Live demo coming soon",
  },
  {
    id: "whisperwave",
    title: "Whisper Wave",
    tag: "Real-time chat",
    description:
      "WhisperWave is a real-time chat application designed to deliver a seamless, modern, and responsive messaging experience. This application focuses on simplicity, speed, and clean UI to make conversations smooth and engaging.",
    techDescription:
      "This project demonstrates my skills in React, Tailwind CSS, and Supabase powered by PostgreSQL, showcasing the ability to build fast, reliable, and user-friendly real-time communication platforms.",
    media: { image: "/assets/WhisperWave.jpg" },
  },
  {
    id: "ems",
    title: "EMS",
    tag: "Employee management",
    description:
      "EMS is a modern Employee Management System web app with role-based authentication, designed to streamline admin and employee workflows while ensuring secure access and smooth interactions.",
    techDescription:
      "This project highlights my skills in React, Supabase, and Framer Motion, featuring role-based authentication, dynamic admin/employee dashboards, real-time data updates, and interactive UI animations.",
    media: { image: "/assets/EMS.jpg" },
  },
  {
    id: "significo",
    title: "Significo",
    tag: "Frontend practice",
    description:
      "Created a clone of the Significo website to showcase my skills in HTML, CSS, and JavaScript. This project demonstrates attention to design details, smooth animations, and a solid understanding of frontend development techniques for modern web applications.",
    techDescription:
      "This project showcases my skills in HTML, CSS, JavaScript, GSAP, and Locomotive JS, focusing on design precision, fluid motion, and advanced frontend development techniques.",
    media: { video: "/assets/Significo.mp4", poster: "/assets/significo.png" },
  },
  {
    id: "prism",
    title: "Prism Studio",
    tag: "Frontend practice",
    description:
      "The Prism Effect is a personal project inspired by the popular brand, built to practice creating a modern and visually captivating website for trendy goggles and frames.",
    techDescription:
      "This project showcases my skills in HTML, CSS, JavaScript, and Locomotive JS to craft sleek, animated, and immersive web experiences.",
    media: { video: "/assets/prism.mp4", poster: "/assets/prism.png" },
  },
];
