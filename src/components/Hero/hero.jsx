import { useEffect, useState } from "react";
import styles from "./hero.module.css";
import pizza from "../../assets/pizzaContainer.webp";

const firstText = "طعم متفاوت،";
const secondText = "تجربه متفاوت";
const total = firstText.length + secondText.length;

function Hero() {
    const [count, setCount] = useState(0);

    // افکت تایپ: هر ۱۲۰ میلی‌ثانیه یک حرف
    useEffect(() => {
        if (count >= total) return;
        const timer = setTimeout(() => setCount(count + 1), 120);
        return () => clearTimeout(timer);
    }, [count]);

    const first = firstText.slice(0, count);
    const second = secondText.slice(0, Math.max(0, count - firstText.length));
    const typingSecond = count > firstText.length;

    // پیتزا کمی به سمت نشانگر ماوس کج می‌شود
    const tilt = (e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        e.currentTarget.style.setProperty("--x", x);
        e.currentTarget.style.setProperty("--y", y);
    };

    return (

        <section className={styles.hero} id="home" onPointerMove={tilt}>

            <div className={styles.content}>
                <h1 className={styles.title} aria-label={`${firstText} ${secondText}`}>
                    <span aria-hidden="true">
                        {first}
                        {!typingSecond && <i className={styles.cursor} />}
                    </span>
                    <span aria-hidden="true">
                        {second}
                        {typingSecond && <i className={styles.cursor} />}
                    </span>
                </h1>
                <p className={styles.description}>هر گام، یک نت؛ هر طعم، یک سمفونی</p>
                <a href="#menu" className={styles.button}>مشاهده منو</a>
            </div>
            <div className={styles.stage}>
                <img src={pizza} alt="پیتزای رو پیتزا" fetchPriority="high" />
            </div>
            <a href="#menu" className={styles.scrollIndicator}>
                <span>SCROLL TO EXPLORE</span>
                <span className={styles.scrollLine} />
            </a>
            
        </section>
    );
}

export default Hero;