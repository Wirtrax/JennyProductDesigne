import React, { useState } from "react";
import logo from '/src/image/logo.svg'
import style from './headerStyle.module.css'
import clsx from 'clsx';

function Header() {

    const [activeIndex, setActiveIndex] = useState(null);

    const menuItems = ["Home", "About", "Service", "Resume", "Project", "Contact"];

    return (
        <header className={style.header}>
            <nav className={style.headerMenu}>
                <div className={style.groupMenu}>
                    {menuItems.slice(0, 3).map((item, id) => (
                        <p
                            key={id}
                            onMouseOver={() => setActiveIndex(id)}
                            onMouseOut={() => setActiveIndex(null)}
                            className={clsx({ [style.active]: activeIndex === id }, style.menuItem)}
                        >
                            {item}
                        </p>
                    ))}
                </div>

                <div className={style.logoContainer}>
                    <img src={logo} alt="Logo" className={style.logo} />
                </div>

                <div className={style.groupMenu}>
                    {menuItems.slice(3).map((item, id) => (
                        <p
                            key={id + 3}
                            onMouseOver={() => setActiveIndex(id + 3)}
                            onMouseOut={() => setActiveIndex(null)}
                            className={clsx({ [style.active]: activeIndex === id + 3 }, style.menuItem)}
                        >
                            {item}
                        </p>
                    ))}
                </div>


            </nav>
        </header>
    )
}

export default Header