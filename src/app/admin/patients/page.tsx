import CustomPage from "@/features/customPage/CustomPage";
import PatientsList from "@/widgets/admin/patients/patientsList/PatientsList";
import React from "react";

const page = () => {
  return (
    <CustomPage noLink title="Пациенты">
      <PatientsList />
    </CustomPage>
  );
};

export default page;
