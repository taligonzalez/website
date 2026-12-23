import { motion } from "framer-motion";
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import './Gallery.css'
import './Art.css'

const illustration = [
  { src: './mainart/lilyOfTheValley.jpg', title: "Lily Of the Valley", desc: "Peri and Dale in a coffee shop" },
  { src: "./mainart/dread_queen_Sam.jpg", title: "Goddess of Spring", desc: "Sam portraying the Goddess of Spring" },
  { src: "./mainart/willows_room.jpg", title: "Willow's room", desc: "Willow's room drawing" },
  { src: "./mainart/background_practice.jpg", title: "Mystery Shack", desc: "Mystery Shack drawing" },
];

const conceptArt = [
  { src: "./mainart/boardDesign.png", title: "Board Design", desc: "Strategy game board design for VIST 376 Game Design I" },
  { src: "./mainart/deerDesign.jpg", title: "Deer Design", desc: "Y2K deer character design for a game design contest" },
];

const Art = () => {
  return (
    <motion.div className='art'>
        <motion.h1 className="art-header">VISUAL ART</motion.h1>

        <motion.p>Under Construction!!</motion.p>


        <motion.h2 className="art-subheading">Illustration</motion.h2>
        <Gallery items = {illustration} />
        <motion.h2 className="art-subheading">Game Concept Art</motion.h2>
        <Gallery items = {conceptArt} />
        <Footer/>
    </motion.div>
  )
}

export default Art