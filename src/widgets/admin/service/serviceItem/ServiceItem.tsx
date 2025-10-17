"use client";
import { FC, useState } from "react";
import { Service } from "@/services/types/services";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import styles from "./styles.module.scss";
import { deleteService } from "@/services/store/serviceSlice/utils";
import ServiceForm from "../serviceForm/ServiceForm";
import SubServiceForm from "../subServiceForm/SubServiceFor";
import SubServiceItem from "../subServiceItem/SubServiceItem";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { IServiceItem } from "./types";

const ServiceItem: FC<IServiceItem> = ({ service, active }) => {
  const dispatch = useAppDispatch();
  const [showEdit, setShowEdit] = useState(false);
  const [showSubForm, setShowSubForm] = useState(false);

  const handleDelete = () => {
    if (confirm("Удалить услугу?")) {
      dispatch(deleteService(service.service_id));
    }
  };
  if (active !== service.service_id) return;
  return (
    <div className={styles.serviceWrapper}>
      <div className={styles.header}>
        <div className={styles.buttons}>
          <CustomButton paddings="9px" onClick={() => setShowEdit(true)} text="Редактировать" />
          <CustomButton
            paddings="9px"
            onClick={() => setShowSubForm(true)}
            text="Добавить подуслугу"
          />
          <CustomButton variant="red_solid" paddings="9px" onClick={handleDelete} text="Удалить" />
        </div>
      </div>

      {showEdit && <ServiceForm service={service} onClose={() => setShowEdit(false)} />}
      {showSubForm && (
        <SubServiceForm serviceId={service.service_id} onClose={() => setShowSubForm(false)} />
      )}

      <div className={styles.subservices}>
        {service.subServices.map((sub) => (
          <SubServiceItem key={sub.sub_id} subservice={sub} />
        ))}
      </div>
    </div>
  );
};

export default ServiceItem;
