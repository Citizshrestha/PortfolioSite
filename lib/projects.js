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
    id: "tiffincraft",
    title: "TiffinCraft",
    tag: "Android · Meal subscription marketplace",
    description:
      "A two-sided marketplace for home-cooked meals in Nepal: customers find nearby home cooks on a map, subscribe to weekly or monthly meal plans, skip or swap days, track orders live and pay with eSewa. Cooks run their kitchen from the same app with menus, plans, deliveries and earnings, while an admin web panel verifies cooks and settles commission.",
    techDescription:
      "Built with Java on Android using Retrofit, a Node.js and Express.js REST API on MySQL, real-time Socket.IO order tracking and chat, Firebase Cloud Messaging push notifications, JWT and Google OAuth sign-in, Cloudinary uploads, and a React and Vite admin panel with Recharts analytics.",
    media: { video: "/assets/projects/tiffincraft.mp4", poster: "/assets/projects/tiffincraft-poster.webp" },
    links: { github: "https://github.com/Citizshrestha/TiffinCraft" },
  },
  {
    id: "deessa",
    title: "deessa Foundation",
    tag: "Remote work · NGO website",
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
];
