"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "@/lib/projects";

const TECH_TERMS = [
  "React", "TypeScript", "GSAP", "Tailwind CSS", "Node.js", "Express.js", "MongoDB",
  "HTML", "CSS", "JavaScript", "Locomotive JS", "Supabase", "PostgreSQL", "JWT",
  "Next.js", "Vite", "Socket.IO", "Stripe", "Cloudinary", "Docker", "Google OAuth",
  "Framer Motion", "Python", "Java", "MySQL", "Redis", "REST API",
  "Android", "Retrofit", "Firebase Cloud Messaging", "Recharts",
];
// Longest first so "Tailwind CSS" wins over "CSS". (?!\w) instead of a trailing \b so terms ending in "." or "O" still match.
const TECH_RE = new RegExp(
  `\\b(${[...TECH_TERMS].sort((a, b) => b.length - a.length).map((t) => t.replace(/\./g, "\\.")).join("|")})(?!\\w)`,
  "g"
);

const Highlighted = ({ text }) =>
  text.split(TECH_RE).map((part, i) => (
    <span
      key={i}
      style={{
        color: i % 2 ? "var(--accent)" : "var(--foreground)",
        opacity: i % 2 ? 1 : 0.9,
        fontWeight: i % 2 ? 600 : 400,
      }}
    >
      {part}
    </span>
  ));

const Media = ({ media, title }) => {
  const [failed, setFailed] = useState(false);
  const still = media.image || media.poster;
  return (
    <div
      className="relative w-full overflow-hidden rounded-lg shadow-2xl"
      style={{ paddingBottom: "56.25%", backgroundColor: "var(--secondary)" }}
    >
      {media.video && !failed ? (
        <video
          src={media.video}
          poster={media.poster}
          aria-label={`${title} demo video`}
          className="absolute top-0 left-0 object-cover w-full h-full"
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="metadata"
          onError={() => setFailed(true)}
        />
      ) : (
        <img
          src={still}
          alt={`${title} screenshot`}
          loading="lazy"
          className="absolute top-0 left-0 object-cover w-full h-full"
        />
      )}
    </div>
  );
};

const LinkButton = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-opacity border-2 rounded-full hover:opacity-80"
    style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
  >
    {children}
  </a>
);

const ProjectList = () => (
  <div className="flex flex-col gap-20 xl:gap-32">
    {projects.map((project, index) => (
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className={`flex flex-col ${index % 2 === 0 ? "xl:flex-row" : "xl:flex-row-reverse"} gap-8 xl:gap-12 items-center`}
      >
        <div className="w-full xl:w-1/2">
          <Media media={project.media} title={project.title} />
        </div>

        <div className="flex flex-col w-full gap-6 xl:w-1/2">
          <div className="flex flex-col gap-3">
            {project.tag && (
              <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--foreground)", opacity: 0.6 }}>
                {project.tag}
              </span>
            )}
            <div
              className="inline-block px-6 py-3 border-2 rounded-lg w-fit"
              style={{ borderColor: "var(--accent)", backgroundColor: "transparent" }}
            >
              <h2 className="text-3xl font-bold xl:text-4xl" style={{ color: "var(--accent)" }}>
                {project.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-base leading-relaxed xl:text-lg" style={{ color: "var(--foreground)", opacity: 0.9 }}>
              {project.description}
            </p>
            <p className="text-base leading-relaxed xl:text-lg">
              <Highlighted text={project.techDescription} />
            </p>
          </div>

          {(project.links || project.note) && (
            <div className="flex flex-wrap items-center gap-3">
              {project.links?.live && (
                <LinkButton href={project.links.live}>
                  <FiExternalLink aria-hidden /> Live site
                </LinkButton>
              )}
              {project.links?.github && (
                <LinkButton href={project.links.github}>
                  <FaGithub aria-hidden /> Source code
                </LinkButton>
              )}
              {project.note && (
                <span className="text-sm" style={{ color: "var(--foreground)", opacity: 0.6 }}>
                  {project.note}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.div>
    ))}
  </div>
);

export default ProjectList;
