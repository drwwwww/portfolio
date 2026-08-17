"use client";
import { motion } from "motion/react"

export default function Experience() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="px-4 mt-6 relative z-10"
    >
      <div className="rd-card mx-auto max-w-5xl p-6 max-sm:p-4">
        <div className="rd-corner rd-corner-tl"></div>
        <div className="rd-corner rd-corner-tr"></div>
        <div className="rd-corner rd-corner-bl"></div>
        <div className="rd-corner rd-corner-br"></div>

        <div className="flex flex-row items-start justify-between gap-4 max-sm:flex-col">
          <div>
            <h2 className="font-hud text-sm tracking-widest text-[var(--rd-red)] mb-1">{"// EXPERIENCE"}</h2>
            <h3 className="font-hud text-xl font-bold tracking-wide max-sm:text-lg">HONEYWELL TECHNOLOGIES</h3>
            <p className="font-mono-hud text-sm text-[#a89a9a]">IT Intern — Atlanta, GA</p>
          </div>
          <span className="rd-badge">May 2026 — Aug 2026</span>
        </div>

        <div className="rd-divider my-4"></div>

        <div className="mb-4">
          <p className="font-mono-hud text-xs tracking-widest text-[#ffb3bf] mb-2">PROJECT MERCURY — AUTONOMOUS WEB-NAVIGATION AGENT</p>
          <ul className="list-none space-y-2 text-[#d9d0d0] text-sm leading-relaxed">
            <li>▸ Engineered an AI-driven web navigation and exploration framework that replaces rule-based automation with a trained reinforcement-learning agent capable of completing intent-driven tasks across dynamic web environments.</li>
            <li>▸ Built the environment layer in Playwright to discover pages and interactive elements, constructing a knowledge graph of navigational states and transitions for the agent to learn on.</li>
            <li>▸ Formulated navigation as a goal-conditioned MDP and trained a DQN agent (Stable-Baselines3, Gymnasium, PyTorch) using Q-learning with experience replay, reward shaping, and epsilon-greedy exploration over 200K timesteps to learn one policy that generalizes across start-destination pairs.</li>
            <li>▸ Benchmarked the trained policy against BFS and value-iteration baselines to validate near-optimal path efficiency, then presented the framework&apos;s architecture and results to technical and business stakeholders.</li>
            <li>▸ Partnered with management and the Enterprise Architecture team to research and evaluate new AI solutions, attending vendor meetings and workshops with providers including Collibra and Truyo.</li>
            <li>▸ Completed a computer vision (OpenCV) training course during the internship, building applied CV skills alongside the reinforcement-learning work.</li>
          </ul>
        </div>

        <div className="flex flex-row flex-wrap gap-1.5">
          <span className="rd-badge">Reinforcement Learning</span>
          <span className="rd-badge">PyTorch</span>
          <span className="rd-badge">Stable-Baselines3</span>
          <span className="rd-badge">Gymnasium</span>
          <span className="rd-badge">Playwright</span>
          <span className="rd-badge">OpenCV</span>
          <span className="rd-badge">Python</span>
        </div>
      </div>
    </motion.div>
  );
}
