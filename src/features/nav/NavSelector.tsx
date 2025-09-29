import { useNav } from "@/shared/hooks/useNav";
import styles from "./styles.module.scss";
import { useMedia } from "@/shared/hooks/useMedia";

const NavSelector = () => {
  const { isOpen, toggle } = useNav();
  const { type } = useMedia();
  return (
    <div className={styles.container}>
      <div className={`${styles.selector} ${styles._li}`} onClick={toggle}>
        Отделения{" "}
        {type === "desktop" && (
          <img className={isOpen ? styles.icon_rotate : ""} src="/icons/expand_down.svg" alt="" />
        )}
      </div>
    </div>
  );
};

export default NavSelector;
