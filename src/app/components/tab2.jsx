"use client";
import { motion } from "motion/react"
import Link from "next/link";

export default function Tab2() {
  return (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="relative z-10 mt-8"
    >
        <div className="flex flex-row justify-center gap-1 max-sm:gap-0">
            <Link href="/" className="rd-tab">Projects</Link>
            <Link href="/skills" className="rd-tab rd-tab-active">Skills</Link>
            <Link href="/certs" className="rd-tab">Certifications</Link>
        </div>
        <div className="rd-divider max-w-md mx-auto"></div>
    </motion.div>
  );
}
