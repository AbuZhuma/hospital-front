import styles from "./styles.module.scss";

const HeroSection = () => {
  return (
    <div className={styles.hero}>
      <img className={`${styles.waves} ${styles.wave1}`} src="/images/wave1.png" alt="" />
      <img className={`${styles.waves} ${styles.wave2}`} src="/images/wave2.png" alt="" />
      <img className={`${styles.waves} ${styles.wave3}`} src="/images/wave3.png" alt="" />

      <img className={styles.bgImage} src="/images/hero_bg.jpg" alt="" />
      <div className={styles.bgOverlay}></div>
      <div className={styles.texts}>
        <h2>Забота о здоровье нации</h2>
        <div>
          <p>Национальный госпиталь Кыргызской</p>
          <p>Республики – ваш надежный партнер в медицине</p>
        </div>
      </div>
      <div className={styles.border_bot}></div>
    </div>
  );
};

export default HeroSection;
