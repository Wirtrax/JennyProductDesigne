import style from './mySkill.module.css'
import serviceIMG from '../../image/portfolio/services4.png'
import ArrowButton from '../button/arrowButton'
function MySkill({ children }) {
    return (
        <div className={style.servicesCard} style={{ position: 'relative' }}>
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    left: 0,
                    bottom: '45%',
                    background: 'rgba(104, 104, 104, 0.2)',
                    borderRadius: '25rem',
                    border: '2px solid rgba(104, 104, 104, 0.2)'

                }}
            ></div>
            <h3 className={style.cardServicesTitle}>{children}</h3>
            <div style={{ position: 'relative' }}>
                <img src={serviceIMG} alt="serviceIMG" />
                <div className={style.button}>
                    <ArrowButton size={70} bgColor={'rgba(29, 41, 57, 1)'} />
                </div>
            </div>
        </div>
    )
}

export default MySkill