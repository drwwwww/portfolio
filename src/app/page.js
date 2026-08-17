"use client";
import Intro from "./components/intro";
import Experience from "./components/experience";
import Projects from "./components/projects";
import Tab from "./components/tab";

export default function Home() {
  return (
    <div className="site-bg">
      <Intro></Intro>
      <Experience></Experience>
      <Tab></Tab>
      <Projects></Projects>
    </div>
  );
}
