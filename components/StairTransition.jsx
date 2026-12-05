"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Stairs from "./Stairs";
const stairTransition = () => {
  const pathname = usePathname();

  return (
    <>
      {/* mode="wait" allows exactly one child, so only the per-route stairs live inside it */}
      <AnimatePresence mode="wait">
        <div key={pathname}>
          <motion.div className="fixed top-0 left-0 right-0 z-[60] flex w-screen h-screen pointer-events-none">
            <Stairs />
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Initial-load cover: no key and no exit, so it never needed AnimatePresence */}
      <motion.div className="fixed top-0 w-screen h-screen pointer-events-none bg-primary"
        initial={{opacity: 1}} 
        animate={{
          opacity: 0,
          transition: {delay: 1, duration: 0.4, ease: "easeInOut"}
        }} />
    </>
  );
};

export default stairTransition;
