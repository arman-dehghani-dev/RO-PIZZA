import styles from "./footer.module.css";
import Logo from "../../assets/Logo.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faInstagram,
    faWhatsapp
} from "@fortawesome/free-brands-svg-icons";
import {
    faLocationDot,
    faPhone,
    faArrowUp
} from "@fortawesome/free-solid-svg-icons";

function Footer() {

    return (
        
        <footer className={styles.footer} id="footer">

            <div className={styles.container}>

                <div className={styles.brand}>

                    <div className={styles.brandHeader}>
                        <img src={Logo} alt="RO PIZZA Logo" />

                        <div className={styles.brandTitle}>
                            <h2>RO PIZZA</h2>
                            <p>هر گام، یک نت؛ هر طعم، یک سمفونی</p>
                        </div>
                    </div>

                    <p className={styles.description}>
                        طعم متفاوت، تجربه‌ای فراموش‌نشدنی.
                        با ما طعم تازه‌ای از پیتزا رو تجربه کن.
                    </p>

                </div>

                {/* Contact */}
                <div className={styles.contact}>

                    <h3>ارتباط با ما</h3>

                    <a href="tel:+989000000000">
                        <FontAwesomeIcon icon={faPhone} />
                        <span>شماره تماس</span>
                    </a>

                    <a href="#location">
                        <FontAwesomeIcon icon={faLocationDot} />
                        <span>موقعیت ما</span>
                    </a>

                    <div className={styles.socials}>

                        <a
                            href="https://instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                        >
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>

                        <a
                            href="https://whatsapp.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="WhatsApp"
                        >
                            <FontAwesomeIcon icon={faWhatsapp} />
                        </a>

                    </div>

                </div>

            </div>

            <div className={styles.bottom}>

                <p>
                    © 2026 RO PIZZA | تمامی حقوق محفوظ است.
                </p>

                <a href="#home" className={styles.backToTop}>
                    <span>رفتن به بالای صفحه</span>
                    <FontAwesomeIcon icon={faArrowUp} />
                </a>

            </div>

        </footer>
    );
}

export default Footer;
