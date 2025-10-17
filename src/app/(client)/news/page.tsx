import CustomPage from "@/features/customPage/CustomPage";
import NewsList from "@/widgets/admin/news/newsList/NewsList";
import React from "react";

const page = () => {
  return (
    <CustomPage title="Новости">
      <NewsList />
    </CustomPage>
  );
};

export default page;
