import React from "react";
import clsx from "clsx";

import HelloButton from './helloButton.jsx'
import style from './helloStyle.module.css'

import Jenny from '../../image/Jenny/mainJenny.png'
import JennyEffect from '../../image/Jenny/ennyEffect.png'
import star from '../../image/star/Star.svg'
import orangeLeftEff from '../../image/effects/orangeLeftEff.svg'
import quote from '../../image/star/quote-up.svg'

function Hello() {
    const stars = new Array(5).fill(star)

    return (
        <section className={style.helloContainer}>
            <div style={{ textAlign: 'center' }} className={style.titleContainer}>
                <HelloButton>Hello!</HelloButton>
                <h1 className={style.title}>I’m
                    <span className={style.OrangeText}> Jenny</span>,
                    <br />
                    <span className={style.effectContainer}>
                        Product Designer
                        <img src={orangeLeftEff} alt="Jenny" className={style.titleEffect} />
                    </span>
                </h1>
            </div>
            <div className={style.infoContainer}>
                <div className={style.infoJenny}>
                    <img src={quote} alt="quote" style={{ paddingBottom: '15px', height: '100%' }} />
                    <p className={style.infoTetx}>Jenny’s Exceptional product design <br />
                        ensure our website’s success.<br />
                        Highly Recommended
                    </p>
                </div>
                <div className={style.JennyImg}>
                    <div className={style.bgJenny}></div>
                    <img src={JennyEffect} alt="" className={style.bgJennyEffect} />
                    <img src={Jenny} alt="Jenny" />
                </div>
                <div className={clsx(style.infoJenny, style.infoStar)}>
                    <div>
                        {stars.map((item, index) => <img src={item} alt="star" key={index} />)}
                    </div>
                    <div >
                        <p className={style.JennyAge}>10 Years</p>
                        <p>Experince</p>
                    </div>
                </div>
            </div>
        </section>


    )
}

export default Hello