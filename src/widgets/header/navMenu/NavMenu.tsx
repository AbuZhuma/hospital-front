import styles from "./styles.module.scss";
import Link from "next/link";
import NavSelector from "@/features/nav/NavSelector";
import { useMedia } from "@/shared/hooks/useMedia";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";

const NavMenu = () => {
  const { open } = useModal();
  const { type } = useMedia();
  return (
    <div>
      {type === "tablet" || type === "mobile" ? <CustomButton text="меню" icon={false} /> : null}
      {type === "desktop" ? (
        <nav className={styles.nav}>
          <ul className={styles._ul}>
            <Link href="/" className={styles._li}>
              О госпитале
            </Link>
            <Link href="/page/news" className={styles._li}>
              Новости
            </Link>
            <NavSelector />
            <Link href="/" className={styles._li}>
              Контакты
            </Link>
            <p className={styles._li} onClick={() => open("orderSearch")}>
              Найти запись
            </p>
          </ul>
        </nav>
      ) : null}
    </div>
  );
};

export default NavMenu;
