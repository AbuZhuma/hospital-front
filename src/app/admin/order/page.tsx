import CustomPage from "@/features/customPage/CustomPage";
import CreateForm from "@/widgets/admin/orders/createForm/CreateForm";

const page = () => {
  return (
    <CustomPage noLink title="Создание записи">
      <CreateForm />
    </CustomPage>
  );
};

export default page;
