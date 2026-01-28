"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/common/Card";
import { CreatePasteForm } from "@/components/features/paste/CreatePasteForm";

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[85vh] relative z-10">

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10 space-y-3 max-w-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          Share Code Securely.
        </h1>
        <p className="text-base text-gray-500">
          No signup. No tracking. Just paste.
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-xl"
      >
        <Card>
          <CreatePasteForm />
        </Card>
      </motion.div>
    </main>
  );
}
