import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { getAppointmentsByService } from "@/services/store/appointmentSlice/utils";

const OrdersPageController = () => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState({
    date: "",
    extraFilter: "Все"
  });

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!params?.id) return;

    const opt: { serviceId: number; isExtra?: boolean; date?: string } = {
      serviceId: Number(params.id)
    };

    if (filters.extraFilter === "Только Extra") {
      opt.isExtra = true;
    } else if (filters.extraFilter === "Только обычные") {
      opt.isExtra = false;
    }

    if (filters.date) {
      opt.date = filters.date;
    }

    dispatch(getAppointmentsByService(opt));
  }, [params?.id, filters, dispatch]);

  return (
    <div className={styles.filters}>
      <CustomInput
        paddings="10px 10px"
        width="200px"
        type="date"
        value={filters.date}
        setValue={(val) => handleFilterChange("date", val)}
      />

      <CustomSelector
        paddings="10px 10px"
        width="200px"
        title={filters.extraFilter}
        options={["Все", "Только Extra", "Только обычные"]}
        onSelect={(option) => handleFilterChange("extraFilter", option)}
      />
    </div>
  );
};

export default OrdersPageController;
