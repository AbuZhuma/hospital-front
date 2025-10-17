import { FC, useEffect, useState } from "react";
import OneSubService from "../oneSubService/OneSubService";
import styles from "./styles.module.scss";
import { ISubServicesList } from "./types";
import { SubService } from "@/services/types/services";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { setChoosed } from "@/services/store/appointmentSlice/appointmentSlice";

const SubServiceList: FC<ISubServicesList> = ({ sub_services, variant = "add" }) => {
  const dispatch = useAppDispatch();
  const choosed = useAppSelector((state) => state.appointments.choosed_sub_services);
  const [selected, setSelected] = useState<SubService[]>(choosed);

  const onChoose = (el: SubService) => {
    setSelected((prev) => {
      const exists = prev.find((item) => item.sub_id === el.sub_id);
      if (exists) {
        return prev.filter((item) => item.sub_id !== el.sub_id);
      } else {
        return [...prev, el];
      }
    });
  };

  useEffect(() => {
    dispatch(setChoosed(selected));
  }, [selected, dispatch]);

  return (
    <div className={styles.list}>
      {sub_services?.map((el) => (
        <OneSubService
          variant={variant}
          key={el.sub_id}
          onClick={() => onChoose(el)}
          el={el}
          active={!!selected.find((s) => s.sub_id === el.sub_id)}
        />
      ))}
    </div>
  );
};

export default SubServiceList;
