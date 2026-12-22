import { motion } from "framer-motion";
import { PiGithubLogoBold } from "react-icons/pi";

export const ProjectCard = ({ title, description, image, links = [], tags = [], side = "left" }) => {
    const media = (
        <motion.div className='prog-col'>
            <img src={image} alt={`${title} preview`}/>
            <div className='link-list'>
                {links.map(({ url, label, icon: Icon = PiGithubLogoBold }) => (
                    <motion.a key={url} href={url} target="_blank" rel="noreferrer" aria-label={`${title}: ${label}`}>
                        <Icon className={`prog-link ${side}-link`}/>
                    </motion.a>
                ))}
            </div>
        </motion.div>
    );

    const text = (
        <motion.div className={`prog-col ${side}-text`}>
            <motion.h2 className='prog-card-header'>{title}</motion.h2>
            <motion.p className='prog-text'>{description}</motion.p>
            <motion.div className='span-list'>
                {tags.map((tag) => (
                    <motion.span key={tag}>{tag}</motion.span>
                ))}
            </motion.div>
        </motion.div>
    );

    return (
        <motion.div className={`prog-card ${side}`}>
            {side === "left" ? <>{media}{text}</> : <>{text}{media}</>}
        </motion.div>
    );
};