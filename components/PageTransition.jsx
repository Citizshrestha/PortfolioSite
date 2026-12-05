"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

const PageTransition = ({ children }) => {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      {/* One keyed child per route: mode="wait" exits the old page and its overlay together, then mounts the new one */}
      <div key={pathname}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
          className="w-full min-h-screen"
        >
          {children}
        </motion.div>

        {/* Optional overlay effect */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{
            opacity: 0,
            transition: { delay: 0.2, duration: 0.3, ease: "easeInOut" },
          }}
          exit={{
            opacity: 1,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-30 pointer-events-none bg-primary"
        />
      </div>
    </AnimatePresence>
  );
};

export default PageTransition;
