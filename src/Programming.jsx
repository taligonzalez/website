import React from 'react'
import { motion } from "framer-motion";
import './Art.css'
import './Prog.css'
import './App.css'
import { Footer } from "./components/Footer";
import { PiGithubLogoBold } from "react-icons/pi";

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

        <motion.div className='prog-card left'>
          <motion.div className='prog-col'>
            <img src="tabs/aboutme.jpg" alt=""/>
            <motion.a href="https://github.com/taligonzalez/website" target="_blank">
              <PiGithubLogoBold className='prog-link left-link'/>
            </motion.a>
          </motion.div>
          <motion.div className='prog-col left-text'>
            <motion.h2 className='prog-card-header'> Portfolio Website (Jun 2026 - Present)</motion.h2>
            <motion.p className='prog-text'>
              This portfolio displays my programming, art, and writing projects in an aesthetic and mobile-friendly website.
              It's a work in progress as I plan to fix bugs, implement accessibility features, and add finishing touches to make this website truly shine!
              Excluding icons, all assets have been created by me through Procreate.
            </motion.p>
            <motion.div className='span-list'>
              <motion.span>ReactJS</motion.span>
              <motion.span>Node.js</motion.span>
              <motion.span>CSS</motion.span>
              <motion.span>Git</motion.span>
              <motion.span>Procreate</motion.span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className='prog-card right'>
          <motion.div className='prog-col right-text'>
            <motion.h2 className='prog-card-header'> FakeTea POS (Oct 2026 - Dec 2026)</motion.h2>
            <motion.p className='prog-text'>
              I, along with 4 full-stack developers, created a fully-functional POS system for a fictional boba tea shop.
              Our POS system focused on user-friendly UI design, accessibility, inventory management, sales analytics, and real-time order tracking.
              My main contributions were managing the front-end of the cashier interface and implementing the translation feature on the kiosk interface with Google Translate API and manual Spanish translations.
            </motion.p>
            <motion.div className='span-list'>
              <motion.span>ReactJS</motion.span>
              <motion.span>Node.js</motion.span>
              <motion.span>CSS</motion.span>
              <motion.span>PostgreSQL</motion.span>
              <motion.span>Google Cloud APIs</motion.span>
              <motion.span>Git</motion.span>
            </motion.div>
          </motion.div>
          <motion.div className='prog-col'>
            <img src="projects/faketea.jpg" alt=""/>
            <motion.a href="https://github.com/taligonzalez/faketea" target="_blank">
              <PiGithubLogoBold className='prog-link right-link'/>
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
      <Footer/>
    </motion.div>
  )
}

export default Programming