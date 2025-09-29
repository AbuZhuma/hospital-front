import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useState } from "react";

const RestoreOrder = () => {
  const [value, setValue] = useState("");

  return (
    <div className={styles.restore}>
      <div className={styles.inner}>
        <p className={styles.title}>Отменить запись</p>
        <div className={styles.inputs}>
          <CustomInput
            label="Код записи"
            type="text"
            placeHolder="Введите код записи"
            value={value}
            setValue={(val) => setValue(val)}
          />{" "}
        </div>
        <CustomButton text="Отменить запись" variant="green" icon={false} />
      </div>
    </div>
  );
};

export default RestoreOrder;
