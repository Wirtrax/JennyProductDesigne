import React from "react";
import style from './titleStyle.module.css';

function Title({ markText, children, size }) {

    const textSize = {
        huge: '96px',
        medium: '64px',
        small: '48px'
    }

    return (
        <h2 className={style.title} style={{ fontSize: textSize[size] || "64px" }}>
            {children}
            <span className={style.orangeText} style={{ fontSize: `${textSize[size]}` }}>
                {markText || null}
            </span>
        </h2>
    )
}

export default Title