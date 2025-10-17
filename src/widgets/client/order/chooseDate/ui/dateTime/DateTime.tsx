import CustomDate from "@/shared/ui/dynamicUi/customDate/CustomDate";
import styles from "./styles.module.scss";
import ChooseTime from "../../../chooseTime/ChooseTime";
import {
  getAvailabilityMap,
  getSlotsForDate,
  getSubIds,
  getTotalTime
} from "@/shared/helpers/utils";
import { FC, useEffect, useMemo } from "react";
import { IDateTime } from "./types";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getAvailability } from "@/services/store/appointmentSlice/utils";

const DateTime: FC<IDateTime> = ({ state, setState }) => {
  const { service_id, choosed_sub_services, availability } = useAppSelector(
    (state) => state.appointments
  );
  const subServices = useAppSelector((state) => state.appointments.choosed_sub_services);

  const dispatch = useAppDispatch();
  const availabilityMap = useMemo(() => {
    return getAvailabilityMap(availability);
  }, [availability]);

  const totalTime = useMemo(() => {
    return getTotalTime(subServices);
  }, [choosed_sub_services]);

  const subIds = useMemo(() => {
    return getSubIds(choosed_sub_services);
  }, [choosed_sub_services]);

  useEffect(() => {
    if (service_id) {
      dispatch(getAvailability({ serviceId: service_id, subserviceIds: subIds.join(",") }));
    }
  }, [choosed_sub_services, service_id]);

  return (
    <div className={styles.top}>
      <CustomDate
        onSelectDay={(d) => {
          setState({ date: d, time: null });
        }}
        selectedDate={state.date ?? undefined}
        availabilityMap={availabilityMap}
      />
      <ChooseTime
        date={state.date}
        totalTimeMinutes={totalTime}
        slots={getSlotsForDate(state.date, availability)}
        onChooseTime={(timeStr: string) => {
          setState((s) => ({ ...s, time: timeStr }));
        }}
        chosenTime={state.time}
      />
    </div>
  );
};

export default DateTime;
