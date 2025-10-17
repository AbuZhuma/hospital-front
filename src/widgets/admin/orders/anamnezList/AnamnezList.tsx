import { FC, useState } from "react";
import styles from "./styles.module.scss";
import { IAnamnezList } from "./types";
import OneAnamnez from "../oneAnamnez/OneAnamnez";
import { useAppSelector } from "@/shared/hooks/useRedux";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import CreateAnamnezForm from "../createAnamnezForm/CreateAnamnezForm";

const AnamnezList: FC<IAnamnezList> = ({ list, appointment }) => {
  const staffUser = useAppSelector((state) => state.staff.user);
  const [isOpen, setIsOpen] = useState(false);
  const isExist = list.some((el) => el?.staffId === staffUser?.staff_id);

  return (
    <div className={styles.list}>
      <div className={styles.controller}>
        <p className={styles.title}>Анамнез:</p>
        {!isExist && (
          <CustomButton
            onClick={() => setIsOpen(!isOpen)}
            text="Добавить анамнез"
            paddings="10px"
          />
        )}
      </div>
      <CreateAnamnezForm appointment={appointment} isOpen={isOpen} setIsOpen={setIsOpen} />
      {list.map((el, i) => (
        <OneAnamnez appointment={appointment} anamnez={el} key={i} />
      ))}
    </div>
  );
};

export default AnamnezList;
