import React from "react"
import style from './helloButtonStyle.module.css'
import orangeEffect from '../../image/effects/orangeRightEff.svg'
function HelloButton({ children, withEffect }) {
    return (
        <div className={style.helloButton}>
            <p className={style.helloButtonText}>{children}</p>
            {!withEffect && <img
                src={orangeEffect}
                alt="orangeEffect"
                className={style.effect}
            />}
        </div>
    )
}

export default HelloButton