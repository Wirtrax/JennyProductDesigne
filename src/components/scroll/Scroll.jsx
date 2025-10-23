import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import styles from "./ScrollingTextBlock.module.css";
import star from '../../image/effects/Star 2.svg'

const textItems = [
  "Первая строка текста",
  "Вторая строка текста",
  "Третья строка текста",
  "Четвертая строка текста",
  "Пятая строка текста",
  "Шестая строка текста",
  "Седьмая строка текста",
  "Восьмая строка текста",
  "Девятая строка текста",
  "Десятая строка текста",
];

const ScrollingTextBlock = () => {
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const textWidth = textRef.current.offsetWidth / 2;
    const duration = 15;

    gsap.fromTo(
      textRef.current,
      { x: "0%" },
      {
        x: `-${textWidth}px`,
        duration: duration,
        repeat: -1,
        ease: "linear",
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % textWidth),
        },
      }
    );
  }, []);

  return (
    <div className={styles.block}>
      <div className={styles.textWrapper}>
        <div className={styles.textContent} ref={textRef}>
          {[...textItems, ...textItems].map((text, index) => (
            <div key={index} className={styles.textItem}>
              <img src={star} alt="example" className={styles.image} />
              {text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScrollingTextBlock;
