import Link from "next/link";
import styles from "./styles.module.scss";
import { FC } from "react";
import { IOneSubService } from "./types";
import { useNav } from "@/shared/hooks/useNav";

const OneSubService: FC<IOneSubService> = ({ subDepartment }) => {
  const { toggle } = useNav();
  return (
    <Link className={styles.one} onClick={toggle} href={`/departments/${subDepartment.id}`}>
      {subDepartment.title}
    </Link>
  );
};

export default OneSubService;
