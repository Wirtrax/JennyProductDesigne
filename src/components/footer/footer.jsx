import React from 'react';
import styles from './footerStyle.module.css';
import InfoButton from '../button/infoButton';
import youTube from '../../image/icon/youtube.png'
import whatsapp from '../../image/icon/whatsapp.png'
import instagram from '../../image/icon/instagram.png'
import facebook from '../../image/icon/facebook.png'
import logo from '../../image/logo.svg'
import send from '../../image/icon/filled.png'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.containerFooter}>
        <div className={`${styles.containerPortfolioTitle} ${styles.footerHeader}`}>
          <div className={`${styles.title} ${styles.titleFooter}`}>
            Lets Connect there
          </div>
          <div className={`${styles.btnPortfolioSave} ${styles.btnFooter}`}>
            <InfoButton withArrow={true}>Hire Me</InfoButton>
          </div>
        </div>
        <div className={styles.gridFooterContainer}>
          <div className={styles.gridItemFooter1}>
            <div className={styles.logo}><img src={logo} alt="Логотип" /></div>
            <div className={styles.descriptionFooter}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.
            </div>
            <div className={styles.iconsFooter}>
              <img src={youTube} alt="youTube" />
              <img src={whatsapp} alt="whatsapp" />
              <img src={instagram} alt="instagram" />
              <img src={facebook} alt="facebook" />
            </div>
          </div>
          <div className={styles.gridItemFooter}>
            <div className={styles.nameFooter}>Navigation</div>
            <ul className={styles.menuFooter}>
              <li className={styles.listFooter}><a href="#">Home</a></li>
              <li className={styles.listFooter}><a href="#">About Us</a></li>
              <li className={styles.listFooter}><a href="#">Service</a></li>
              <li className={styles.listFooter}><a href="#">Resume</a></li>
              <li className={styles.listFooter}><a href="#">Project</a></li>
            </ul>
          </div>
          <div className={styles.gridItemFooter}>
            <div className={styles.nameFooter}>Contact</div>
            <ul className={styles.menuFooter}>
              <li className={styles.listFooter}><a href="#">+91 7738443636</a></li>
              <li className={styles.listFooter}><a href="#">Jaycrea36@gmail.com</a></li>
              <li className={styles.listFooter}><a href="#">Portfolio-jcrea.com</a></li>
            </ul>
          </div>
          <div className={styles.gridItemFooter}>
            <div className={styles.nameFooter}>Get the latest information</div>
            <div className={styles.emailFooter}>
              <input type="text" placeholder="Email Address" />
              <div className={styles.iconFooter}>
                <img src={send} alt="send" />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <div className={styles.copyFooter1}>Copyright© 2023 Jayesh. All Rights Reserved.</div>
          <div className={styles.copyFooter1}>User Terms & Conditions | Privacy Policy</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
