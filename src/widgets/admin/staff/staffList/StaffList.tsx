"use client";
import { useAppSelector } from "@/shared/hooks/useRedux";
import ListWrapper from "@/shared/ui/staticUi/listWrapper/ListWrapper";
import StaffView from "../staffView/StaffView";

const StaffList = () => {
  const { staff } = useAppSelector((state) => state.staff);
  console.log(staff);
  
  return (
    <ListWrapper>
      {staff?.map((el, i) => (
        <StaffView key={i} el={el} />
      ))}
    </ListWrapper>
  );
};

export default StaffList;
