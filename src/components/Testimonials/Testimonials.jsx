import { useRef } from "react";
import Title from "../title/Title"
import style from './testimonialsStyle.module.css'
import Review from "./rewiew"
function Testimonials() {
    const scrollRef = useRef(null);
    let isDown = false;
    let startX;
    let scrollLeft;

    const handleMouseDown = (e) => {
        isDown = true;
        startX = e.pageX - scrollRef.current.offsetLeft;
        scrollLeft = scrollRef.current.scrollLeft;
    };

    const handleMouseLeave = () => {
        isDown = false;
    };

    const handleMouseUp = () => {
        isDown = false;
    };

    const handleMouseMove = (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };
    return (
        <section className={style.reviewsContent}>
            <div className={style.testimonialsContainer}>
                <div className={style.reviewsTitle}>
                    <Title markText={'My Results'} size={'small'}>Testimonials That <br /> Speak to </Title>
                    <p className={style.reviewsTitleP}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed congue interdum ligula a dignissim.
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed lobortis orci elementum egestas lobortis.
                    </p>
                </div>
            </div>
            <div className={style.reviews}
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
            >
                <Review evaluation={5}>
                    consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.Sed lobortis orci elementum egestas lobortis.
                    Sed lobortis orci elementum egestas lobortis.
                </Review>

                <Review evaluation={5}>
                    consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.Sed lobortis orci elementum egestas lobortis.
                    Sed lobortis orci elementum egestas lobortis.
                </Review>

                <Review evaluation={5}>
                    consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.Sed lobortis orci elementum egestas lobortis.
                    Sed lobortis orci elementum egestas lobortis.
                </Review>

                <Review evaluation={5}>
                    consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.Sed lobortis orci elementum egestas lobortis.
                    Sed lobortis orci elementum egestas lobortis.
                </Review>

                <Review evaluation={5}>
                    consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.Sed lobortis orci elementum egestas lobortis.
                    Sed lobortis orci elementum egestas lobortis.
                </Review>
            </div>
        </section>
    )
}
export default Testimonials