import { useState } from "react";
import styles from "./menu.module.css";
import Product from "../product/product";
import peperoni from "../../assets/peperoni.webp";
import chicken from "../../assets/chicken.webp";
import vegetables from "../../assets/vegetables.webp";
import meat from "../../assets/meat.webp";
import pepsi from "../../assets/pepsi.webp";
import sprite from "../../assets/sprite.webp";
import fanta from "../../assets/fanta.webp";
import doogh from "../../assets/doogh.webp";

const pizzas = [
    {
        name: "پیتزا پپرونی",
        description: "پپرونی، پنیر موزارلا و سس مخصوص",
        image: peperoni
    },
    {
        name: "پیتزا قارچ و پنیر",
        description: "قارچ تازه، پنیر موزارلا و ادویه مخصوص",
        image: meat
    },
    {
        name: "پیتزا چیکن باربیکیو",
        description: "مرغ گریل‌شده، سس باربیکیو و پنیر موزارلا",
        image: chicken
    },
    {
        name: "پیتزا سبزیجات",
        description: "قارچ، زیتون، فلفل دلمه‌ای و گوجه تازه",
        image: vegetables
    }
];

const drinks = [
    {
        name: "اسپرایت",
        description: "نوشیدنی لیمویی خنک",
        image: sprite
    },
    {
        name: "فانتا",
        description: "نوشیدنی پرتقالی",
        image: fanta
    },
    {
        name: "پپسی",
        description: "نوشابه گازدار خنک",
        image: pepsi
    },
    {
        name: "دوغ",
        description: "خنک و گوارا با طعم اصیل ایرانی",
        image: doogh
    }
];

function Menu() {

    const [activeTab, setActiveTab] = useState("pizza");

    const items = activeTab === "pizza" ? pizzas : drinks;

    return (
        <section className={styles.menu} id="menu">

            <div className={styles.tabs}>

                <button
                    className={activeTab === "pizza" ? styles.active : ""}
                    onClick={() => setActiveTab("pizza")}
                >
                    پیتزا
                </button>

                <button
                    className={activeTab === "drinks" ? styles.active : ""}
                    onClick={() => setActiveTab("drinks")}
                >
                    نوشیدنی
                </button>

            </div>

            <div className={styles.heading}>
                {activeTab === "pizza" ? (
                    <>
                        <h2>طعم‌هایی برای عاشقان پیتزا</h2>
                        <p>
                            هر پیتزا داستانی از طعم و کیفیت است.
                            انتخاب کن و لذت ببر.
                        </p>
                    </>
                ) : (
                    <>
                        <h2>نوشیدنی‌های RO PIZZA</h2>
                        <p>
                            یک نوشیدنی خنک برای کامل کردن طعم غذات.
                        </p>
                    </>
                )}
            </div>

            <div className={styles.products}>
                {items.map((item) => (
                    <Product
                        key={item.name}
                        {...item}
                    />
                ))}
            </div>

        </section>
    );
}

export default Menu;