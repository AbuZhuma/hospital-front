import OneNews from "@/widgets/home/trendNews/ui/one_news/OneNews";
import styles from "./styles.module.scss";

const News = () => {
  const template = new Array(8).fill({
    img: "/images/trend.png",
    desc: "Готов ли Минздрав к возможному появлению оспы обезьян в Кыргызстане",
    date: "4 сентября 2024"
  });
  return (
    <div className={styles.news}>
      {template.map((el, i) => (
        <OneNews {...el} key={i} />
      ))}
    </div>
  );
};

export default News;
