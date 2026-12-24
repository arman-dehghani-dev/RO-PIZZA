import { useEffect, useRef, useState } from "react";
import styles from "./product.module.css";

function Product({ name, description, image }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.15 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <article ref={ref} className={`${styles.product} ${visible ? styles.visible : ""}`}>
            <img src={image} alt={name} loading="lazy" width="600" height="600" />
            <h3>{name}</h3>
            <p>{description}</p>
        </article>
    );
}

export default Product;
