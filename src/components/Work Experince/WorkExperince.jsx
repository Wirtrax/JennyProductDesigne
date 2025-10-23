import ExperinceTitle from "./ExperinceTitle";
import Title from "../title/Title";
import style from "./WorkExperinceStyle.module.css";
import exppMap from "../../image/portfolio/exp2.svg";

const experiences = [
    { title: "Cognizant, Mumbai", text: "Sep 2016- July 2020" },
    { title: "Sugee Pvt limited, Mumbai", text: "Sep 2020- July 2023" },
    { title: "Cinetstox, Mumbai", text: "Sep 2023" },
    { title: "Experince Designer", text: "Lorem ipsum dolor sit amet..." },
    { title: "UI/UX Designer", text: "Lorem ipsum dolor sit amet..." },
    { title: "Lead UX Designer", text: "Lorem ipsum dolor sit amet..." }
];

function WorkExperince() {
    return (
        <section className={style.experiencContainer}>
            <div style={{
                textAlign: 'center',
                padding: '45rem 0rem',

            }}>
                <Title markText={" Work Experience"} size={'medium'}>My</Title>
            </div>
            <div className={style.contentContainer}>
                <div>
                    {experiences.slice(0, 3).map((exp, index) => (
                        <ExperinceTitle title={exp.title} key={index}>
                            {exp.text}
                        </ExperinceTitle>
                    ))}
                </div>
                <div>
                    <img src={exppMap} alt="Experience Map" />
                </div>
                <div>
                    {experiences.slice(3).map((exp, index) => (
                        <ExperinceTitle title={exp.title} key={index}>
                            {exp.text}
                        </ExperinceTitle>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default WorkExperince;