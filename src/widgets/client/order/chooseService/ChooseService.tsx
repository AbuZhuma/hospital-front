"use client";
import styles from "./styles.module.scss";
import OneService from "../../../admin/service/oneService/OneService";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";
import { useIsAdminRoute } from "@/shared/hooks/useIsAdminRoute";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { setServiceId } from "@/services/store/appointmentSlice/appointmentSlice";
import { Service } from "@/services/types/services";
import { orderTitles } from "@/services/store/orderSlice";

const ChooseService = () => {
  const { set } = useOrderTabsMethods();
  const router = useRouter();
  const services = useAppSelector((state) => state.service.services);
  const dispatch = useAppDispatch();
  const isAdminRoute = useIsAdminRoute();

  const onClickService = (el: Service) => {
    if (isAdminRoute) {
      router.push(`/admin/order/${el.service_id}`);
    } else {
      dispatch(setServiceId({ service_id: el.service_id, sub_services: el.subServices }));
      orderTitles.subService = el.name;
      set("subService");
    }
  };

  return (
    <div className={styles.order}>
      {services?.map((el, i) => (
        <OneService onClick={() => onClickService(el)} title={el.name} key={i} />
      ))}
    </div>
  );
};

export default ChooseService;
