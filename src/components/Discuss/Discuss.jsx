import styles from './discussStyle.module.css';
import Title from '../title/Title';
import InfoButton from '../button/infoButton';
import emailIcon from '../../image/star/email.svg';
import starIcon from '../../image/star.png';
import awardIcon from '../../image/award.png';
import shieldIcon from '../../image/shield-tick.png';

function Discuss() {
    return (
        <section className={styles.haveIdea}>
            <Title markText={' Let’s Discuss'} size={'small'}>
                Have an Awesome Project  <br />Idea?
            </Title>
            <div className={styles.send}>
                <div className={styles.inputSendCont}>
                    <img src={emailIcon} alt="email" className={styles.sendIcon} />
                    <input type="text" placeholder="Enter Email Address" className={styles.sendInput} />
                </div>
                <InfoButton>Send</InfoButton>
            </div>
            <div className={styles.iconsHaveIdea}>
                <div className={styles.haveIdeaIcon}>
                    <img src={starIcon} alt="stars" />
                    <div className={styles.text}>4.9/5 Average Ratings</div>
                </div>
                <div className={styles.haveIdeaIcon}>
                    <img src={awardIcon} alt="award" />
                    <div className={styles.text}>25+ Winning Awards</div>
                </div>
                <div className={styles.haveIdeaIcon}>
                    <img src={shieldIcon} alt="certified" />
                    <div className={styles.text}>Certified Product Designer</div>
                </div>
            </div>
        </section>
    );
}

export default Discuss;