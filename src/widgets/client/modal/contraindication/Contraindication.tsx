import { useState } from "react";
import styles from "./styles.module.scss";

const Contraindication = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h3 className={styles.subtitle}>Абсолютные противопоказания:</h3>
        <ul className={styles.list}>
          <li>-беременность или подозрение на нее;</li>
          <li>-возраст до 18 лет без наличия клинических показаний;</li>
          <li>-масса тела пациента более 130 кг.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.subtitle}>Относительные противопоказания:</h3>
        <ul className={styles.list}>
          <li>-выраженная клаустрофобия;</li>
          <li>-наличие гиперкинезов — непроизвольных подергиваний тела;</li>
          <li>-тяжелое состояние пациента, при котором он не сможет выполнять инструкции врача.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.subtitle}>Противопоказания к КТ с контрастом:</h3>
        <ul className={styles.list}>
          <li>- аллергия на йод;</li>
          <li>- поливалентная или перекрестная аллергия в анамнезе;</li>
          <li>
            - любые ранее перенесенные побочные реакции на содержащий йод контрастный препарат;
          </li>
          <li>- высокие показатели креатинина в крови;</li>
          <li>- заболевания щитовидной железы, печени и почек;</li>
          <li>- тяжелая форма бронхиальной астмы;</li>
          <li>- операции на щитовидной железе;</li>
          <li>- сахарный диабет II типа.</li>
        </ul>
      </section>

      <div className={styles.checkboxContainer}>
        <label>
          <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />Я
          ознакомился с информацией
        </label>
      </div>
    </div>
  );
};

export default Contraindication;
