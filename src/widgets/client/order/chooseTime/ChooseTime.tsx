import styles from "./styles.module.scss";
import { useMemo } from "react";
import { IChooseTime } from "./types";

const roundUpTo30 = (d: Date) => {
  const m = d.getMinutes();
  if (m === 0 || m === 30) return d;
  if (m < 30) {
    d.setMinutes(30, 0, 0);
    return d;
  } else {
    d.setHours(d.getHours() + 1);
    d.setMinutes(0, 0, 0);
    return d;
  }
};

const formatTime = (d: Date) => {
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
};

const ChooseTime = ({ date, totalTimeMinutes, slots, onChooseTime, chosenTime }: IChooseTime) => {
  const availableTimes = useMemo(() => {
    if (!date || totalTimeMinutes <= 0 || !slots || slots.length === 0) return [];

    const results: string[] = [];

    for (const s of slots) {
      try {
        const slotFrom = new Date(s.from);
        const slotTo = new Date(s.to);

        const startCandidate = roundUpTo30(new Date(slotFrom.getTime()));

        const stepMs = 30 * 60 * 1000;
        const neededMs = totalTimeMinutes * 60 * 1000;

        for (
          let cur = new Date(startCandidate.getTime());
          cur.getTime() + neededMs <= slotTo.getTime();
          cur = new Date(cur.getTime() + stepMs)
        ) {
          const mm = cur.getMinutes();
          if (mm !== 0 && mm !== 30) continue;
          if (date) {
            const curDateKey = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate())
              .toISOString()
              .slice(0, 10);
            const chosenKey = new Date(date.getFullYear(), date.getMonth(), date.getDate())
              .toISOString()
              .slice(0, 10);
            if (curDateKey !== chosenKey) continue;
          }
          results.push(formatTime(cur));
        }
      } catch (e) {}
    }

    const uniq = Array.from(new Set(results)).sort((a, b) => {
      const [ah, am] = a.split(":").map(Number);
      const [bh, bm] = b.split(":").map(Number);
      return ah * 60 + am - (bh * 60 + bm);
    });

    return uniq;
  }, [date, totalTimeMinutes, slots]);

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <div className={styles.setting}>
          <div className={`${styles.round} ${styles.green}`}></div>
          <p>- Есть свободное время</p>
        </div>
        <div className={styles.setting}>
          <div className={`${styles.round} ${styles.red}`}></div>
          <p>- Нет свободного времени</p>
        </div>
      </div>
      <hr />
      <p className={styles.p}>Выберите одно свободное время в этот день</p>
      <div className={styles.bottom}>
        {availableTimes.length === 0 ? (
          <div className={styles.noTimes}>Нет доступных времен</div>
        ) : (
          availableTimes.map((t) => {
            const isChosen = chosenTime === t;
            return (
              <div
                key={t}
                className={`${styles.oneTime} ${isChosen ? styles.selectedTime : ""}`}
                onClick={() => onChooseTime?.(t)}
              >
                {t}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChooseTime;
