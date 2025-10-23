import style from './rewiewStyle.module.css'
import star from '../../image/star/Star.svg'
import quote from '../../image/star/quote-down.svg'
import indus from '../../image/star/indusich.png'
function Review({ children, evaluation }) {

    const countStar = new Array(Math.ceil(evaluation)).fill(star)

    return (
        <div className={style.rewCon}>
            <div className={style.headerContentRew}>
                <div>
                    <div className={style.personeInfo}>
                        <img src={indus} alt="avatar" />
                        <div>
                            <p>Jayesh Patil</p>
                            <p>CEO, Lirante</p>
                        </div>
                    </div>
                    <div className={style.grade}>
                        <div>
                            {
                                countStar.map((item, index) => (
                                    <img src={item} alt="star" key={index} className={style.starImg} />
                                ))
                            }
                        </div>
                        <span>{evaluation}</span>
                    </div>
                </div>
                <img src={quote} alt="quote" />
            </div>
            <p className={style.rewText}>
                {children}
            </p>
        </div>
    )
}

export default Review