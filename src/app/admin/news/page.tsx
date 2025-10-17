import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import NewsList from "@/widgets/admin/news/newsList/NewsList";
import NewsPageController from "@/widgets/admin/news/controller/NewsPageController";

const page = () => {
  return (
    <CustomPage noLink title="Новости">
      <div className={styles.container}>
        <NewsPageController />
        <NewsList />
      </div>
    </CustomPage>
  );
};

export default page;
