import { useEffect, useRef, useState } from "react";
import { PiArrowSquareLeftDuotone } from "react-icons/pi";
import { PiArrowSquareRightDuotone } from "react-icons/pi";
import { PiXSquareDuotone } from "react-icons/pi";
import { motion } from "framer-motion";

export const Gallery = ({ items }) => {
    const [index, setIndex] = useState(null);
    const dialogRef = useRef(null);
    const item = index === null ? null : items[index];
    const isOpen = item !== null;

    useEffect(() => {
        if (isOpen && !dialogRef.current.open) dialogRef.current.showModal();
    }, [isOpen]);

    const close = () => dialogRef.current.close();
    const step = (n) => setIndex((i) => (i + n + items.length) % items.length);

    return (
        <>
            <div className="gallery">
                {items.map((art, i) => (
                    <button type="button" key={art.src} className="gallery-thumb" onClick={() => setIndex(i)}>
                        <img src={art.src} alt={art.title} loading="lazy" />
                    </button>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                className="popup"
                aria-label={item?.title}
                onClose={() => setIndex(null)}
                onClick={(e) => e.target === e.currentTarget && close()}
                onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") step(-1);
                    if (e.key === "ArrowRight") step(1);
                }}
            >
                {item && (
                    <motion.div
                        className="popup-body"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <div className="popup-controls popup-close">
                            <button className="popup-controls popup-btns" aria-label="Close" type="button" onClick={close}><PiXSquareDuotone/></button>
                        </div>
                        <div className="popup-controls art-carousel">
                            <button className="popup-controls popup-btns" type="button" onClick={() => step(-1)} aria-label="Previous"><PiArrowSquareLeftDuotone/></button>
                            <img src={item.src} alt={(item.title)} />
                            <button className="popup-controls popup-btns" type="button" onClick={() => step(1)} aria-label="Next"><PiArrowSquareRightDuotone/></button>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </motion.div>
                )}
            </dialog>
        </>
    );
};