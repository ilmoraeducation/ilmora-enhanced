"use client";

import { useSmoothScroll } from "@/hooks/use-interactions";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { MouseGlow, NoiseTexture } from "@/components/ui/ambient-backgrounds";
import { FloatingContactWidget } from "@/components/ui/contact-widget";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function ClientWrapper() {
  useSmoothScroll();
  const pathname = usePathname();

  return (
    <>
      <ScrollProgress />
      <MouseGlow color="124,58,237" />
      <NoiseTexture />
      <FloatingContactWidget />

      {/* Page transition overlay — fades in then out on route change */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          className="fixed inset-0 z-[200] pointer-events-none"
          initial={{ opacity: 1, backgroundColor: "#000" }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
      </AnimatePresence>
    </>
  );
}
