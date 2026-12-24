import { useState } from "react";
import styles from "./menu.module.css";
import Product from "../product/product";
import peperoni from "../../assets/peperoni.webp";
import chicken from "../../assets/chicken.webp";
import vegetables from "../../assets/vegetables.webp";
import meat from "../../assets/meat.webp";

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
    },
];

// const drinks = [
//     {
//         name: "اسپرایت",
//         description: "نوشیدنی لیمویی خنک",
//         image: sprite
//     },
//     {
//         name: "قانتا",
//         description: "نوشیدنی پرتقالی",
//         image: fanta
//     },

//     {
//         name: "پپسی",
//         description: "نوشابه گاز دار خنک",
//         image: pepsi
//     },

//     {
//         name: "آب  معدنی",
//         description: "آب اشامیدنی",
//         image: water
//     }

// ]

function Menu() {

    const [activeTab, setActiveTab] = useState("pizza");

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

            {activeTab === "pizza" && (
                <div className={styles.products}>
                    {pizzas.map((pizza) => (
                        <Product
                            key={pizza.name}
                            {...pizza}
                        />
                    ))}
                </div>
            )}

            {activeTab === "drinks" && (
                <div className={styles.products}>
                    <p>به‌زودی منوی نوشیدنی‌ها اضافه می‌شود.</p>
                </div>
            )}

        </section>
    );
}

export default Menu;
