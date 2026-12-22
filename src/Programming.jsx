import React from 'react'
import { motion } from "framer-motion";
import './Art.css'
import './Prog.css'
import './App.css'
import { Footer } from "./components/Footer";
import { ProjectCard } from './components/ProjectCard';

const projects = [
  {
    title: "Portfolio Website (Jun 2026 - Present)",
    description: "This portfolio displays my programming, art, and writing projects in an aesthetic and mobile-friendly website. It's a work in progress as I plan to fix bugs, implement accessibility features, and add finishing touches to make this website truly shine! Excluding icons, all assets have been created by me through Procreate.",
    image: "tabs/aboutme.jpg",
    links: [{ url: "https://github.com/taligonzalez/website", label: "GitHub" }],
    tags: ["ReactJS", "Node.js", "CSS", "Git", "Procreate"],
  },
  {
    title: "FakeTea POS (Oct 2026 - Dec 2026)",
    description: "I, along with 4 full-stack developers, created a fully-functional POS system for a fictional boba tea shop. Our POS system focused on user-friendly UI design, accessibility, inventory management, sales analytics, and real-time order tracking. My main contributions were managing the front-end of the cashier interface and implementing the translation feature on the kiosk interface with Google Translate API and manual Spanish translations.",
    image: "projects/faketea.jpg",
    links: [{ url: "https://github.com/taligonzalez/faketea", label: "GitHub" }],
    tags: ["ReactJS", "CSS", "PostgreSQL", "Google Cloud APIs", "Git", "Figma"],
  }
];

const Programming = () => {
  return (
    <motion.div className='programming'>
      <motion.h1 className='prog-header'>
        Programming
      </motion.h1>

      <motion.h2 className='prog-header'>
        Under Construction!!
      </motion.h2>

      <motion.div className='prog-list'>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            {...project}
            side={index % 2 === 0 ? "left" : "right"}
          />
        ))}
      </motion.div>
      <Footer/>
    </motion.div>
  )
}

export default Programming