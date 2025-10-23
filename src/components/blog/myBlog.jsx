import style from './myBlog.module.css';
import serviceIMG from '../../image/portfolio/blog/Rectangle 10.png';
import ArrowButton from '../button/arrowButton';

function MyBlog({ description, points, highlight }) {
    return (
        <div className={style.servicesCard} style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
                <img src={serviceIMG} alt="serviceIMG" />
                <div className={style.button}>
                    <ArrowButton size={70} bgColor={'rgba(29, 41, 57, 1)'} />
                </div>
            </div>

            <div>
                <p className={style.descriptionBox}
                >{description}</p>
            </div>

            <div className={style.pointsBox}>
                {points.map((point, index) => (
                    <p key={index} className={style.pointItem}>{point}</p>
                ))}
            </div>

            <div className={style.highlightBox}>
                <p>{highlight}</p>
            </div>
        </div>
    );
}

export default MyBlog;


