import { useState, useEffect } from "react";
import Title from "../title/Title";
import MySkill from "./mySkill";
import style from './services.module.css'

const skills = [
    ["UI/UX Design", "Web Development", "Mobile App Design"],
    ["Graphic Design", "Branding", "Animation"],
    ["SEO Optimization", "Marketing", "Copywriting"],
    ["3D Modeling", "Game Design", "Motion Graphics"]
];

const INTERVAL = 5000;

function Service() {

    const [skillParam, setSkillParam] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setSkillParam((prevskillParam) => (prevskillParam + 1) % skills.length);
        }, INTERVAL);

        return () => clearInterval(timer);
    }, []);

    return (

        <section className={style.services}>
            <div className={style.servicesCorn}>
                <div
                    style={{
                        maxWidth: 1440,
                        padding: "0px 32rem",
                        margin: "0 auto",
                    }}
                >
                    <div className={style.servicesTitle}>
                        <Title markText={" Services"} size={"small"}>
                            My
                        </Title>
                        <p className={style.titleText}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Duis lacus nunc, posuere in justo vulputate, bibendum sodales
                        </p>
                    </div>

                    <div className={style.cardContainer}>
                        {skills[skillParam].map((skill, i) => (
                            <MySkill key={i}>{skill}</MySkill>
                        ))}
                    </div>

                    <div className={style.paginationContainer}>
                        {skills.map((_, i) => (
                            <div
                                key={i}
                                className={
                                    i === skillParam ? style.activeDot : style.dot
                                }
                                style={{
                                    width: i === skillParam ? "50px" : "10px",
                                    transition: "width 0.3s ease-in-out",
                                }}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Service;