import React from "react";
import style from './arrowButtonStyle.module.css';


function ArrowButton({ direction, color, bgColor, size, bordColor }) {

    const rotationMap = {
        right: "45deg",
        up: "0deg",
    };

    return (
        <div
            className={style.buttonContainer}
            style={{
                backgroundColor: bgColor,
                borderColor: bordColor || "transparent",
                width: size || '34px',
                height: size || '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <svg width={size / 2 || "34px"} height={size / 2 || "34px"} viewBox="0 0 34 34" fill="none"
                style={{
                    transform: `rotate(${rotationMap[direction] || "0deg"})`,

                }}>
                <path d="M2 32L32 2" stroke={color || 'white'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 2H32V32" stroke={color || 'white'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
}

export default ArrowButton;