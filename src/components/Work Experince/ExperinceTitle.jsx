import style from './ExperinceTitleStyle.module.css'

function ExperinceTitle({ children, title }) {

    return (
        <div className={style.descGroup}>
            <h2 className={style.title}>{title}</h2>
            <p className={style.paragraph}>{children}</p>
        </div>
    )
}

export default ExperinceTitle