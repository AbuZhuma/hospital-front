"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getAppointmentsByService } from "@/services/store/appointmentSlice/utils";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const OrdersPageController = () => {
  const dispatch = useAppDispatch();
  const services = useAppSelector((state) => state.service.services);

  let initialFilters = {
    fromDate: "",
    toDate: "",
    extraFilter: "Все",
    rangeType: "Выбери период",
  }

  const [filters, setFilters] = useState(initialFilters);

  const [currentService, setCurrentService] = useState<number | null>(null);

  const serviceNameToId = useMemo(() => {
    const map = new Map<string, number>();
    services?.forEach((s) => map.set(s.name, s.service_id));
    return map;
  }, [services]);

  const serviceNames = useMemo(
    () => services?.map((s) => s.name) ?? [],
    [services]
  );

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleRangeSelect = (range: string) => {
    const now = new Date();
    let to: Date | null = null;

    if (range === "За неделю") {
      to = new Date(now);
      to.setDate(now.getDate() + 7);
    } else if (range === "За месяц") {
      to = new Date(now);
      to.setMonth(now.getMonth() + 1);
    } else if (range === "За 3 месяца") {
      to = new Date(now);
      to.setMonth(now.getMonth() + 3);
    }

    handleFilterChange("rangeType", range);
    handleFilterChange("fromDate", now.toISOString().split("T")[0]);
    handleFilterChange("toDate", to ? to.toISOString().split("T")[0] : "");
  };

  const clear = () => {
    setFilters(initialFilters)
  }

  useEffect(() => {
    if (!services?.length) return;

    const selectedServiceId = currentService ?? services[0]?.service_id;
    if (!currentService) setCurrentService(selectedServiceId);

    const params: {
      serviceId: number;
      isExtra?: boolean;
      fromDate?: string;
      toDate?: string;
    } = { serviceId: selectedServiceId };

    if (filters.extraFilter === "Только экстренные записи") params.isExtra = true;
    if (filters.extraFilter === "Только записи") params.isExtra = false;
    if (filters.fromDate) params.fromDate = filters.fromDate;
    if (filters.toDate) params.toDate = filters.toDate;

    dispatch(getAppointmentsByService(params));
  }, [services, filters, currentService, dispatch]);

  return (
    <div className={styles.filters}>
      <CustomInput
        paddings="10px 10px"
        width="200px"
        type="date"
        value={filters.fromDate}
        setValue={(val) => handleFilterChange("fromDate", val)}
        label="С даты"
      />

      <CustomInput
        label="По дату"
        paddings="10px 10px"
        width="200px"
        type="date"
        value={filters.toDate}
        setValue={(val) => handleFilterChange("toDate", val)}
      />

      <CustomSelector
        paddings="10px 10px"
        width="200px"
        title={filters.rangeType}
        options={["За неделю", "За месяц", "За 3 месяца"]}
        onSelect={(option) =>
          typeof option === "string" && handleRangeSelect(option)
        }
      />

      <CustomSelector
        paddings="10px 10px"
        width="200px"
        title={filters.extraFilter}
        options={["Все", "Только экстренные записи", "Только записи"]}
        onSelect={(option) =>
          typeof option === "string" &&
          handleFilterChange("extraFilter", option)
        }
      />

      <CustomSelector
        paddings="10px 10px"
        width="200px"
        title={
          services?.find((s) => s.service_id === currentService)?.name ??
          "Выбери сервис"
        }
        options={serviceNames}
        onSelect={(option) => {
          if (typeof option === "string") {
            const id = serviceNameToId.get(option);
            if (id) setCurrentService(id);
          }
        }}
      />
      <CustomButton text="Очистить" onClick={clear} />
    </div>
  );
};

export default OrdersPageController;
