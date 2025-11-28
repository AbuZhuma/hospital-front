"use client";
import { useNav } from "@/shared/hooks/useNav";
import styles from "./styles.module.scss";
import OneService from "./ui/oneService/OneService";
import { useMemo, useState } from "react";
import OneSubService from "./ui/oneSubService/OneSubService";
import { useAppSelector } from "@/shared/hooks/useRedux";
import { SubDepartment } from "@/services/types/departments";

type SubService = { title: string };

const servicesTemplate = [
  {
    id: 1,
    title: "Диагностические подразделения",
    icon: "/icons/med.svg"
  },
  {
    id: 2,
    title: "Терапевтические отделения",
    icon: "/icons/med.svg"
  },
  {
    id: 3,
    title: "Хирургические отделения",
    icon: "/icons/med.svg"
  },
  {
    id: 4,
    title: "Службы экстренной помощи",
    icon: "/icons/med.svg"
  },
  {
    id: 5,
    title: "Административные и вспомогательные службы",
    icon: "/icons/med.svg"
  }
];

const subServiceTemplate: Record<number, SubService[]> = {
  1: [
    { title: "Лаборатория клинического анализа" },
    { title: "Отделение функциональной диагностики" },
    { title: "Рентген-кабинет" },
    { title: "КТ и МРТ диагностика" },
    { title: "Эндоскопический кабинет" }
  ],
  2: [
    { title: "Терапевтическое отделение" },
    { title: "Кардиологическое отделение" },
    { title: "Неврологическое отделение" },
    { title: "Пульмонологическое отделение" },
    { title: "Эндокринологическое отделение" }
  ],
  3: [
    { title: "Хирургическое отделение" },
    { title: "Отделение травматологии и ортопедии" },
    { title: "Отделение нейрохирургии" },
    { title: "Отделение урологии" },
    { title: "Отделение офтальмологии" }
  ],
  4: [
    { title: "Приёмное отделение" },
    { title: "Операционный блок" },
    { title: "Отделение интенсивной терапии" },
    { title: "Станция скорой медицинской помощи" },
    { title: "Пост реанимации" }
  ],
  5: [
    { title: "Аптека" },
    { title: "Пищеблок" },
    { title: "Отдел кадров" },
    { title: "Администрация" },
    { title: "Хозяйственная часть" }
  ]
};

const NavDropDawn = () => {
  const { isOpen, active, setActive } = useNav();
  const {departments} = useAppSelector((state) => state.department)
  const [subDepartments, setSubDepartments] = useState<SubDepartment[] | null>(null)
  return (
    <div className={`${styles.dropDawn} ${!isOpen ? styles.open : styles.close}`}>
      <div className={styles.serviceList}>
        {departments?.map((el, i) => (
          <OneService
            id={el.id}
            active={active}
            title={el.title}
            key={i}
            onClick={() => {
              setActive(el.id)
              el.subDepartments && setSubDepartments(el.subDepartments)
            }}
          />
        ))}
      </div>
      {active ? (
        <div className={styles.subServicesList}>
          {subDepartments?.map((el, i) => (
            <OneSubService subDepartment={el} key={i} />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default NavDropDawn;
