import React from "react";
import style from './infoButtonStyle.module.css';
import rightArrow from '../../image/arrow/rightArrow.svg';
import upRight from '../../image/arrow/upRight.svg';

function InfoButton({ children, withArrow, bolder, rotating }) {

    return (
        <div className={style.buttonContainer}>
            <p className={style.buttonContent} style={bolder && { fontWeight: 700 }}><span>{children}</span>
                {withArrow && <img
                    src={upRight} alt="arrow"
                    className={style.arrow}
                    style={rotating && { transform: 'rotate(-45deg)' }} />}
            </p>
        </div>
    )
}
export default InfoButton