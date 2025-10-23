import React, { useState } from 'react';
import style from './HirMe.module.css';
import Title from '../title/Title';
import Jenny from '../../image/Jenny/why hier me.png';

function HirMe() {
    const circles = new Array(5).fill(null);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section style={{
            backgroundColor: 'rgba(242, 244, 247, 1)',
            borderRadius: '15rem',
            zIndex: '-10',
            marginTop: '80rem'
        }}>
            <div className={style.hirMeContainer}>
                <div>
                    <div
                        className={style.effect}
                        onMouseEnter={(e) => (setIsHovered(true), e.stopPropagation())}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        {circles.map((_, index) => (
                            <div
                                key={index}
                                className={`${style.circle} ${isHovered ? style.active : ""}`}
                                style={{
                                    width: `${380 + index * 68}px`,
                                    height: `${380 + index * 63}px`,
                                    borderWidth: `${9 - index * 2}px`,
                                }}
                            ></div>
                        ))}
                        <img src={Jenny} alt="Jenny" className={`${style.image} ${isHovered ? style.imageDown : ""}`} />
                    </div>
                </div>
                <div className={style.contentContainer}>
                    <div>
                        <Title markText={' Hire Me?'} size={'medium'}>Why</Title>
                    </div>
                    <p className={style.textColor}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales</p>
                    <div className={style.complete}>
                        <div >
                            <p className={style.earningProject}>450+</p>
                            <p className={style.textColor}>Project Completed</p>
                        </div>
                        <div>
                            <p className={style.earningProject}>450+</p>
                            <p className={style.textColor}>Project Completed</p>
                        </div>
                    </div>
                    <div>
                        <a href="#" className={style.moreInfo}>
                            Hire Me
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HirMe;
