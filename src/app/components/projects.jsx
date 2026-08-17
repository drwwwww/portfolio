"use client";
import { motion } from "motion/react"

const projects = [
  {
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Plane",
    badges: ["Scikit-Learn", "Python", "FastAPI", "Next.js"],
    title: "FlySmart — Airline Flight Delay Predictor",
    desc: "A full-stack machine learning application predicting airline flight delays from historical flight data, airport congestion, and weather variables. React/Next.js frontend with Tailwind CSS, a FastAPI backend with Pydantic-validated endpoints serving the trained model, and comprehensive data preprocessing and feature engineering in Python. Deployed to Vercel with CI/CD and serverless model serving.",
    links: [
      { href: "https://flysmartai.vercel.app/", label: "Live" },
      { href: "https://github.com/drwwwww/Airline-Flight-Delay-Predictor", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1471005197911-88e9d4a7834d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173",
    alt: "Crocodile",
    badges: ["Scikit-Learn", "Python", "Pandas", "NumPy"],
    title: "Crocodile Age Classifier AI/ML Model",
    desc: "A supervised machine-learning pipeline classifying crocodile age groups from biometric measurements. Includes data preprocessing, normalization, and feature selection; experimentation across k-NN, SVM, logistic regression, and decision trees; hyperparameter tuning via cross-validation; and confusion-matrix evaluation visualized with Matplotlib and Seaborn to surface class imbalance and misclassification patterns.",
    links: [
      { href: "https://github.com/drwwwww/CrocodileAgeClassifierML", label: "Code" },
    ],
  },
  {
    img: "https://uphhejlgraupnzgkehgd.supabase.co/storage/v1/object/public/backsplashes/igextra.png",
    alt: "Mendr",
    badges: ["React", "Next.js", "Flask", "Supabase"],
    title: "Mendr",
    desc: "A full-stack repair management platform built with React, Next.js, Tailwind, Flask, SQL, and Supabase, deployed on Vercel with a professional domain and serving live users. Manages customer orders, device details, and workflows through a responsive frontend and connected backend, using Supabase PostgreSQL for data and Edge Functions to automate tasks like sending confirmation emails via Resend.",
    links: [
      { href: "https://mendr.org", label: "Live" },
    ],
  },
  {
    img: "https://github.com/drwwwww/MeP3/blob/main/M.png?raw=true",
    alt: "MeP3",
    badges: ["Python"],
    title: "MeP3",
    desc: "A desktop YouTube-to-MP3 converter built with Python, customtkinter, pytubefix, moviepy, and ffmpeg, packaged into a standalone executable with auto-py-to-exe. Features a clean, user-friendly interface, a reliable backend for media processing, and resource bundling to ensure portability across systems.",
    links: [
      { href: "https://github.com/drwwwww/MeP3", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Data",
    badges: ["SQL", "Python", "Flask", "Supabase"],
    title: "Data Probe",
    desc: "A data-driven application built with Python, Flask, SQL, and Supabase, designed to collect user input through typing or voice, then generate and export structured .xml datasheets. Integrates AI assistance for smarter data handling, while the Next.js/React frontend provides an interactive, modern interface.",
    links: [
      { href: "https://github.com/drwwwww/data-probe", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1667372459510-55b5e2087cd0?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Data",
    badges: ["SQL", "Python", "Flask", "Supabase"],
    title: "Student Grade Database",
    desc: "A management tool built with Python, Flask, SQL, and Supabase, designed to store, update, and retrieve student records efficiently. Provides a clean interface for entering grades and calculating performance metrics while maintaining secure, structured data storage.",
    links: [
      { href: "https://github.com/drwwwww/student-grade-database-manager", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Atlanta Skyline",
    badges: ["REST API", "Python"],
    title: "Local Explorer",
    desc: "A Python command-line application integrating the Weather API, Ticketmaster API, and NewsAPI to provide localized information in one place — forecasts, nearby events, and top headlines directly from the terminal.",
    links: [
      { href: "https://github.com/drwwwww/local-explorer", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Theater",
    badges: ["REST API", "React", "Next.js"],
    title: "Movie Lookup",
    desc: "A web application built with React, Next.js, and Tailwind, connected to the OMDb API to fetch details such as titles, cast, release years, and ratings, with a clean, responsive interface for real-time search.",
    links: [
      { href: "https://github.com/drwwwww/movie-lookup-project", label: "Code" },
    ],
  },
  {
    img: "https://images.unsplash.com/photo-1483546416237-76fd26bbcdd1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Notebook",
    badges: ["React", "Next.js", "Flask", "Supabase"],
    title: "Notes App",
    desc: "A full-stack project built with React, Next.js, Tailwind, Flask, SQL, and Supabase, providing a responsive interface for creating, editing, and managing personal notes with secure authentication and real-time updates over REST APIs.",
    links: [
      { href: "https://github.com/drwwwww/notes-app-back-end", label: "Code" },
    ],
  },
];

export default function Projects() {
  return (
    <div className="container p-1 relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-hud text-center text-sm tracking-widest text-[var(--rd-red)] mt-6 mb-4">{"// PROJECT ARCHIVE"}</h2>
        <div className="grid grid-cols-2 gap-4 mx-30 mb-10 mt-2 max-sm:gap-3 max-sm:mx-4 max-sm:grid-cols-1">
          {projects.map((p) => (
            <div key={p.title} className="rd-card p-5 flex flex-col">
              <div className="rd-corner rd-corner-tl"></div>
              <div className="rd-corner rd-corner-tr"></div>
              <div className="rd-corner rd-corner-bl"></div>
              <div className="rd-corner rd-corner-br"></div>
              <figure className="overflow-hidden rounded-sm mb-3 border border-[var(--rd-red)]/20">
                <img
                  className="w-full h-40 object-cover grayscale-[35%] contrast-110 hover:grayscale-0 transition-all duration-300"
                  src={p.img}
                  alt={p.alt}
                />
              </figure>
              <div className="flex flex-row gap-1.5 flex-wrap mb-2">
                {p.badges.map((b) => (
                  <span key={b} className="rd-badge">{b}</span>
                ))}
              </div>
              <h3 className="font-hud font-bold text-base max-sm:text-sm mb-2 tracking-wide">{p.title}</h3>
              <p className="text-sm text-[#c9bfbf] leading-relaxed flex-grow">{p.desc}</p>
              <div className="flex flex-row gap-2 justify-end mt-4">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} className="rd-btn">{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
