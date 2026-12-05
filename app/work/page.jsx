"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import ProjectList from "@/components/ProjectList";

const Work = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-screen py-12 xl:py-20"
    >
      <div className="container px-4 mx-auto sm:px-6 lg:px-10">
        <h1 className="mb-16 text-4xl font-bold text-center xl:text-6xl xl:mb-24">
          <span style={{ color: 'var(--accent)' }}>{'{'}</span>
          <span style={{ color: 'var(--foreground)' }}>Latest Works</span>
          <span style={{ color: 'var(--accent)' }}>{'}'}</span>
        </h1>
      </div>
      <div className="container px-4 mx-auto sm:px-6 lg:px-10">
        <ProjectList />
      </div>
    </motion.div>
  );
};

export default Work;
