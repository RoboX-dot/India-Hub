"use client";
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', overflowX: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.main 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5 }}
          style={{ width: '100vw', minHeight: '100vh' }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
