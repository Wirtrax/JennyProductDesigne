import style from './portfolioStyle.module.css'
import Title from '../title/Title'
import InfoButton from '../button/infoButton'
import PortfolioCard from './portfolioCard'
import ArrowButton from '../button/arrowButton'
function Portfolio() {
    return (
        <section className={style.portfolioContainer}>
            <div className={style.portfolioTitle}>
                <Title markText={'Portfolio'} size={'medium'}>Lets have a look at my </Title>
                <InfoButton>see all</InfoButton>
            </div>
            <div className={style.infoContainer}>
                <PortfolioCard title={'Calathea'}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nulla autem magnam dolor at eos totam suscipit a dolore quia? Soluta rem esse ad! Suscipit, mollitia.
                    Eius, quae! Fugit, nostrum rerum.
                </PortfolioCard>
                <PortfolioCard title={'Calathea'}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nulla autem magnam dolor at eos totam suscipit a dolore quia? Soluta rem esse ad! Suscipit, mollitia.
                    Eius, quae! Fugit, nostrum rerum.
                </PortfolioCard>
            </div>
            <div className={style.portfolioButtons}>
                <p className={style.portfolioButton} >
                    Landing Page
                </p>
                <p className={style.portfolioButton} >
                    Landing Page
                </p>
                <p className={style.portfolioButton} >
                    Landing Page
                </p>
                <p className={style.portfolioButton} >
                    Landing Page
                </p>
                <p className={style.portfolioButton} >
                    Landing Page
                </p>
            </div>

            <div className={style.sideIformation}>
                <div className={style.sideTitle}>
                    <Title size={'small'}>Lirante - Food Dilvery Solution</Title>
                    <ArrowButton size={'10rem'}></ArrowButton>
                </div>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed congue interdum ligula a dignissim.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed lobortis orci elementum egestas lobortis.
                </p>
            </div>
        </section>
    )
}
export default Portfolio