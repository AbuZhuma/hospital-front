import { FC } from "react";
import styles from "./styles.module.scss";
import { Appointment } from "@/services/types/booking";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { formatDate } from "@/shared/helpers/utils";
import { IFormData } from "../../types";
import InfoRow from "../infoRow/InfoRow";
import BooleanField from "../booleanField/BooleanField";
import AnamnezList from "../../../anamnezList/AnamnezList";

interface Props {
  el: Appointment;
  editMode: boolean;
  formData: IFormData;
  setFormData: (data: IFormData) => void;
  handleChange: (f: keyof IFormData, v: any) => void;
}

const Body: FC<Props> = ({ el, editMode, formData, handleChange }) => {
  return (
    <div className={styles.body}>
      <InfoRow title="Дата рождения" value={formatDate(el.patient?.birth_date)} />
      <InfoRow title="Телефон" value={el.patient?.phone} />
      <InfoRow title="Код записи" value={el.appointment_id} />
      <InfoRow
        title="Чек записи"
        value={
          editMode ? (
            <CustomInput
              type="text"
              paddings="7px 10px"
              value={formData.check}
              setValue={(e) => handleChange("check", e)}
            />
          ) : (
            <p className={styles._text}>{formData.check}</p>
          )
        }
      />
      <InfoRow
        title="Статус регистратуры"
        value={
          <BooleanField
            field="is_aproved"
            labelTrue="Подтверждено"
            labelFalse="Не подтверждено"
            withColor
            formData={formData}
            editMode={editMode}
            handleChange={handleChange}
          />
        }
      />

      <InfoRow
        title="DVD"
        value={
          <BooleanField
            field="dvd"
            labelTrue="Да"
            labelFalse="Нет"
            formData={formData}
            editMode={editMode}
            handleChange={handleChange}
          />
        }
      />
      <InfoRow
        title="Печать"
        value={
          <BooleanField
            field="print"
            labelTrue="Да"
            labelFalse="Нет"
            formData={formData}
            editMode={editMode}
            handleChange={handleChange}
          />
        }
      />

      <AnamnezList list={el.anamnez} appointment={el} />
    </div>
  );
};

export default Body;
