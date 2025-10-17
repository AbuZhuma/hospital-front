import styles from "./styles.module.scss";
import Link from "next/link";
import NavSelector from "@/features/nav/NavSelector";
import { useMedia } from "@/shared/hooks/useMedia";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";
import { scrollToSection } from "@/shared/helpers/utils";

const ClientNavMenu = () => {
  const { type } = useMedia();
  return (
    <div>
      {type === "tablet" || type === "mobile" ? <CustomButton text="меню" icon={false} /> : null}
      {type === "desktop" ? (
        <nav className={styles.nav}>
          <ul className={styles._ul}>
            <p onClick={() => scrollToSection("about_us")} className={styles._li}>
              О госпитале
            </p>
            <Link href="/news" className={styles._li}>
              Новости
            </Link>
            <NavSelector />
            <p onClick={() => scrollToSection("footer")} className={styles._li}>
              Контакты
            </p>
          </ul>
        </nav>
      ) : null}
    </div>
  );
};

export default ClientNavMenu;
