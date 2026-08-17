"use client";
import { motion } from "motion/react"
import Intro from "../components/intro";
import Tab3 from "../components/tab3";

const certs = [
  { icon: "/sec.svg", title: "CompTIA Security+", sub: "Security Pro" },
  { icon: "/net.svg", title: "CompTIA Network+", sub: "Network Pro" },
  { icon: "/comp.svg", title: "CompTIA IT Fundamentals+", sub: "ITF+ Pro" },
];

export default function Certs() {
  return (
    <div className="site-bg">
        <Intro></Intro>
        <Tab3></Tab3>
        <div className="container p-1 relative z-10">
                <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            >
                <h2 className="font-hud text-center text-sm tracking-widest text-[var(--rd-red)] mt-6 mb-4">{"// CERTIFICATIONS"}</h2>
                <div className="grid grid-cols-3 gap-4 mx-30 mb-10 mt-2 max-sm:gap-3 max-sm:mx-4 max-sm:grid-cols-1">
                {certs.map((c) => (
                    <div key={c.title} className="rd-card p-6 flex flex-col items-center text-center gap-3">
                        <div className="rd-corner rd-corner-tl"></div>
                        <div className="rd-corner rd-corner-tr"></div>
                        <div className="rd-corner rd-corner-bl"></div>
                        <div className="rd-corner rd-corner-br"></div>
                        <img width="48" height="48" src={c.icon} alt={c.title} />
                        <div>
                            <h3 className="font-hud font-bold text-base tracking-wide">{c.title}</h3>
                            <p className="font-mono-hud text-xs text-[#a89a9a] mt-1">{c.sub}</p>
                        </div>
                    </div>
                ))}
                </div>
                </motion.div>
                </div>
    </div>
  );
}
