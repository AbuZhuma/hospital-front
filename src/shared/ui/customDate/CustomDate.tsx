import { useState } from "react";
import styles from "./styles.module.scss";

type CalendarDay = {
  day: number;
  isPrev: boolean;
  isOpen?: boolean;
  isWeekend?: boolean;
};

const CustomDate = () => {
  const daysTitle = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate();

  const prevMonthDays: CalendarDay[] = Array.from({ length: firstDayIndex }, (_, i) => ({
    day: daysInPrevMonth - firstDayIndex + i + 1,
    isPrev: true
  }));

  const currentMonthDays: CalendarDay[] = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    isPrev: false,
    isOpen: Math.random() > 0.5
  }));

  const allDays: CalendarDay[] = [...prevMonthDays, ...currentMonthDays].map((d, i) => ({
    ...d,
    isWeekend: i % 7 === 5 || i % 7 === 6
  }));

  const monthNames = [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь"
  ];

  const handlePrevMonth = () => {
    setMonth((prev) => {
      if (prev === 0) {
        setYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setMonth((prev) => {
      if (prev === 11) {
        setYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <img src="/icons/arrow_right_blue.svg" className={styles._left} onClick={handlePrevMonth} />
        <div className={styles.date}>
          <p>{monthNames[month]}</p>
          <p>{year}</p>
        </div>
        <img
          src="/icons/arrow_right_blue.svg"
          className={styles._right}
          onClick={handleNextMonth}
        />
      </div>
      <hr className={styles.hr} />
      <div className={styles.days}>
        <div className={styles.daysHead}>
          {daysTitle.map((title) => (
            <div key={title} className={styles.dayTitle}>
              {title}
            </div>
          ))}
        </div>
        <div className={styles.daysBody}>
          {allDays.map((d) => (
            <div
              key={`${d.isPrev ? "prev" : "curr"}-${d.day}`}
              className={`${styles.day} 
                                                ${d.isPrev ? styles.prevDay : ""} 
                                                ${d.isWeekend ? styles.weekend : ""} 
                                                ${!d.isPrev && !d.isWeekend ? (d.isOpen ? styles.openDay : styles.closedDay) : ""}`}
            >
              {d.day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomDate;
