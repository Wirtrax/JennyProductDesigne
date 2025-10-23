import InfoButton from "../button/infoButton";
import Title from "../title/Title";
import MyBlog from "./myBlog";
import style from './Blog.module.css';

function Blog() {
    const data = [
        {
            title: "Blog Post 1",
            description: "App Design",
            points: ["Jayesh Patil", "09 Oct, 2023"],
            highlight: "Design Unraveled: Behind the Scenes of UI/UX Magic"
        },
        {
            title: "Blog Post 2",
            description: "App Design",
            points: ["Jayesh Patil", "09 Oct, 2023"],
            highlight: "Design Unraveled: Behind the Scenes of UI/UX Magic"
        },
        {
            title: "Blog Post 2",
            description: "App Design",
            points: ["Jayesh Patil", "09 Oct, 2023"],
            highlight: "Design Unraveled: Behind the Scenes of UI/UX Magic"
        }
    ];

    return (
        <section className={style.Blogs}>
            <div className={style.BlogsCorn}>
                <div
                    style={{
                        maxWidth: 1440,
                        padding: "0px 32rem",
                        margin: "0 auto",
                    }}
                >
                    <div className={style.BlogsTitle}>
                        <Title size={"small"}>
                            From my <br />blog post
                        </Title>
                        <InfoButton>
                            see all
                        </InfoButton>
                    </div>

                    <div className={style.cardContainer}>
                        {data.map((item, index) => (
                            <MyBlog
                                key={index}
                                title={item.title}
                                description={item.description}
                                points={item.points}
                                highlight={item.highlight}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Blog;
