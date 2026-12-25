import { motion } from "framer-motion";
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import './Gallery.css'
import './Art.css'

const illustration = [
  { src: './mainart/lilyOfTheValley.jpg', title: "Lily Of the Valley", desc: "Peri and Dale on a coffee shop date. Characters belong to Nickelodeon." },
  { src: "./mainart/dread_queen_Sam.jpg", title: "Goddess of Spring", desc: "Sam portraying the Goddess of Spring. Character belongs to OddNation Cartoons." },
  { src: "./mainart/willows_room.jpg", title: "Willow's room", desc: "Environment study of Willow's room. Environment design belongs to Disney." },
  { src: "./mainart/background_practice.jpg", title: "Mystery Shack", desc: "Environment study of the Mystery Shack. Environment design belongs to Disney." },
];

const conceptArt = [
  { src: "./mainart/boardDesign.png", title: "Board Design", desc: "Strategy game board design for VIST 376 Game Design I." },
  { src: "./mainart/deerDesign.jpg", title: "Deer Design", desc: "Y2K deer character design for a game design contest for an indie game called \"The Gravedigger & The Masseur\"." },
  { src: "./mainart/scrap_out.jpg", title: "Bubbles", desc: "Kawaii washing machine character design for a punch-out style game." },
];

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 1.2 } },
};

const VisualArt = () => {
  return (
    <motion.div
      initial={{ opacity: 0}}
      animate={{ opacity: 1 }}
      whileInView={{opacity: 1}}
      viewport={{once: true}}
      transition={{duration: 0.8, delay: 0.2}}
    >
      <motion.div className='art'>
        <motion.h1 
          className="art-header"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        >
          VISUAL ART
        </motion.h1>

        <motion.h2
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        >
          Under Construction!!
        </motion.h2>


        <motion.h2 
          className="art-subheading" 
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        >
          Illustration
        </motion.h2>
        <Gallery items = {illustration} 
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        />
        <motion.h2 
          className="art-subheading" 
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        >
          Game Concept Art
        </motion.h2>
        <Gallery items = {conceptArt} 
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
        />
        <Footer/>
    </motion.div>
    </motion.div>
  )
}

export default VisualArt