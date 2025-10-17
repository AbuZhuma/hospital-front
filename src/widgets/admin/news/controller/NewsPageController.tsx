"use client";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { useRouter } from "next/navigation";

const NewsPageController = () => {
  const router = useRouter();
  return (
    <div className={styles.container}>
      <CustomButton
        onClick={() => router.push("/admin/news/create")}
        variant="blue"
        paddings="10px"
        text="Создать новость"
      />
    </div>
  );
};

export default NewsPageController;
