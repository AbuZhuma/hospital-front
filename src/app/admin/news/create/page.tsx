import CustomPage from "@/features/customPage/CustomPage";
import CreateNewsForm from "@/widgets/admin/news/createNewsForm/CreateNewsForm";

const page = () => {
  return (
    <CustomPage link="/admin/news" backTitle="Назад" title="Создание новости">
      <CreateNewsForm />
    </CustomPage>
  );
};

export default page;
