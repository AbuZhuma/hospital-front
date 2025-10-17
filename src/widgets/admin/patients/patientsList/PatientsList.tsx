"use client";
import ListWrapper from "@/shared/ui/staticUi/listWrapper/ListWrapper";
import { useAppSelector } from "@/shared/hooks/useRedux";
import PatientView from "../patientView/PatientView";

const PatientsList = () => {
  const { patients } = useAppSelector((state) => state.patients);
  return (
    <ListWrapper>
      {patients?.map((el, i) => {
        return <PatientView key={i} patient={el} />;
      })}
    </ListWrapper>
  );
};

export default PatientsList;
