import styles from "./menu.module.css";
import Product from "../product/product";
import peperoni from "../../assets/peperoni.webp";
import chicken from "../../assets/chicken.webp";
import vegetables from "../../assets/vegetables.webp";
import meat from "../../assets/meat.webp";

const pizzas = [
    { name: "پیتزا پپرونی", description: "پپرونی، پنیر موزارلا و سس مخصوص", image: peperoni },
    { name: "پیتزا قارچ و پنیر", description: "قارچ تازه، پنیر موزارلا و ادویه مخصوص", image: meat },
    { name: "پیتزا چیکن باربیکیو", description: "مرغ گریل‌شده، سس باربیکیو و پنیر موزارلا", image: chicken },
    { name: "پیتزا سبزیجات", description: "قارچ، زیتون، فلفل دلمه‌ای و گوجه تازه", image: vegetables },
];

function Menu() {
    return (
        <section className={styles.menu} id="menu">
            <div className={styles.heading}>
                <h2>طعم‌هایی برای عاشقان پیتزا</h2>
                <p>هر پیتزا داستانی از طعم و کیفیت است. انتخاب کن و لذت ببر.</p>
            </div>
            <div className={styles.products}>
                {pizzas.map((pizza) => (
                    <Product key={pizza.name} {...pizza} />
                ))}
            </div>
        </section>
    );
}

export default Menu;
