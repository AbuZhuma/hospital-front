import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { searchAllAppointments, searchAppointments } from "@/services/store/appointmentSlice/utils";
import Link from "next/link";
import { setResults } from "@/services/store/appointmentSlice/appointmentSlice";

const SearchWithCode = () => {
  const [search, setSearch] = useState("");
  const results = useAppSelector((state) => state.appointments.searchResult);
  const dispatch = useAppDispatch();

  const onSearch = () => {
    dispatch(searchAllAppointments({ query: search }));
  };

  useEffect(() => {
    dispatch(setResults([]));
  }, [search]);

  return (
    <div className={styles.container}>
      <CustomInput
        paddings="10px 10px"
        width="200px"
        placeHolder="Поиск"
        type="string"
        value={search}
        setValue={(val) => setSearch(val)}
      />
      <CustomButton onClick={onSearch} paddings="10px 10px" text="Поиск" />
      {results?.length ? (
        <div className={styles.results}>
          {results?.map((el, i) => (
            <Link className={styles._one} key={i} href={`/order/${el?.appointment_id}`}>
              <p>
                <span>ФИО:</span> {el?.patient.full_name}
              </p>
              <p>
                <span>Услуга</span> {el?.service.name}
              </p>
              <p>
                <span>Код:</span> {el?.appointment_id}
              </p>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default SearchWithCode;
