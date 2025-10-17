import { FC } from "react";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import styles from "./styles.module.scss";
import { IFormData } from "../../types";

interface Props {
  field: keyof Pick<IFormData, "is_aproved" | "dvd" | "print">;
  labelTrue: string;
  labelFalse: string;
  withColor?: boolean;
  formData: IFormData;
  editMode: boolean;
  handleChange: (field: keyof IFormData, value: any) => void;
}

const BooleanField: FC<Props> = ({
  field,
  labelTrue,
  labelFalse,
  withColor = false,
  formData,
  editMode,
  handleChange
}) => {
  const val = formData[field];

  return editMode ? (
    <CustomSelector
      title={val ? labelTrue : labelFalse}
      options={[labelTrue, labelFalse]}
      onSelect={(option) => handleChange(field, option === labelTrue)}
      paddings="6px 10px"
    />
  ) : (
    <p className={`${styles._text} ${val ? styles.green : styles.red}`}>
      {val ? labelTrue : labelFalse}
    </p>
  );
};

export default BooleanField;
