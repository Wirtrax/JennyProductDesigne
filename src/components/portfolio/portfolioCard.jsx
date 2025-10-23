import style from './portfolioCardStyle.module.css'
import ArrowButton from '../button/arrowButton'

function PortfolioCard({ children, title }) {
    return (
        <div className={style.portfolioCard}>
            <div className={style.portfolioArrow}>
                <ArrowButton
                    direction={'right'}
                    bgColor={'rgba(253, 133, 58, 0)'}
                    size={'10rem'}
                    color={'rgba(253, 133, 58, 1)'}
                    bordColor={'rgba(253, 133, 58, 1)'}
                />
            </div>
            <div className={style.cardInfo}>
                <h4>{title}</h4>
                <p>{children}</p>
            </div>
        </div>
    )
}

export default PortfolioCard
