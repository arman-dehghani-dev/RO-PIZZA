import styles from "./header.module.css";
import logo from "../../assets/LogoHeader.webp";

function Header() {
    return (
        <header className={styles.header}>
            <a href="#home" className={styles.brand}>
                <img src={logo} alt="رو پیتزا، رفتن به خانه" />
            </a>
            <nav className={styles.nav}>
                <a href="#home">خانه</a>
                <a href="#menu">منو</a>
                <a href="#footer">ارتباط با ما</a>
            </nav>
        </header>
    );
}

export default Header;
