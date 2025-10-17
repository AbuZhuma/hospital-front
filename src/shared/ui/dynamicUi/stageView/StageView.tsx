import { FC } from "react";
import styles from "./styles.module.scss";
import { IStageView } from "./types";

const StageView: FC<IStageView> = ({ stage }) => {
  return (
    <div className={styles.container}>
      <div className={stage === 1 ? styles.active : styles.anActive}>1</div>
      <div className={styles.line}></div>
      <div className={stage === 2 ? styles.active : styles.anActive}>2</div>
    </div>
  );
};

export default StageView;
