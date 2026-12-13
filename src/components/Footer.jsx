import { motion } from "framer-motion";
import { PiGithubLogoDuotone } from "react-icons/pi";
import { PiLinkedinLogoDuotone } from "react-icons/pi"
import { PiNewspaperDuotone } from "react-icons/pi";

const fadeInUp = {
    initial: {opacity: 0, y: 20},
    animate: {opacity: 1, y: 0},
    transition: {duration: 1.2},
};

const staggerContainer = {
    animate: {
        transition:{
            staggerChildren: 0.1,
        },
    },
};



export const Footer = () => {
    return(
        <motion.footer
                className="footer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <motion.a
                    href="https://github.com/taligonzalez/"
                    target="_blank"
                >
                    <PiGithubLogoDuotone className="react-icons"/>
                </motion.a>
                <motion.a
                    href="https://www.linkedin.com/in/natalie-gonzalez27/"
                    target="_blank"
                >
                    <PiLinkedinLogoDuotone className="react-icons"/>
                </motion.a>
                <motion.a 
                    href="https://drive.google.com/file/d/1K8fX5jDMLBUpK6ih_l9ADfrcEc8xNBIU/view?usp=sharing"
                    target="_blank"
                >
                    <PiNewspaperDuotone className="react-icons"/>
                </motion.a>
                <p> &copy; 2026 Natalie Gonzalez. All rights reserved.</p>
              </motion.footer>
    );
};