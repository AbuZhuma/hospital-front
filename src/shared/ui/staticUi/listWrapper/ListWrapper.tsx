import { FC } from "react";
import styles from "./styles.module.scss";
import { IListWrapper } from "./types";

const ListWrapper: FC<IListWrapper> = ({ children }) => {
  return <div className={styles.wrapper}>{children}</div>;
};

export default ListWrapper;
