import { motion } from "framer-motion";
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import './Gallery.css'
import './Art.css'

const illustration = [
  { src: './mainart/lilyOfTheValley.jpg', title: "Lily Of the Valley" },
  { src: "./mainart/dread_queen_Sam.jpg", title: "Board Design" },
  { src: "./mainart/willows_room.jpg", title: "Sam, God of Spring" },
  { src: "./mainart/background_practice.jpg", title: "Mystery Shack" },
];

const conceptArt = [
  { src: "./mainart/boardDesign.png", title: "Board Design" },
  { src: "./mainart/deerDesign.jpg", title: "Deer Design" },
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