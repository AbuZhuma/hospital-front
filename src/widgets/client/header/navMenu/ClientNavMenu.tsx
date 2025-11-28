import styles from "./styles.module.scss";
import Link from "next/link";
import NavSelector from "@/features/nav/NavSelector";
import { useMedia } from "@/shared/hooks/useMedia";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useRouter } from "next/navigation";

const ClientNavMenu = () => {
  const { type } = useMedia();
  const router = useRouter()
  return (
    <div>
      {type === "tablet" || type === "mobile" ? <CustomButton text="меню" icon={false} /> : null}
      {type === "desktop" ? (
        <nav className={styles.nav}>
          <ul className={styles._ul}>
            <p onClick={() => router.push("/aboutus")} className={styles._li}>
              О госпитале
            </p>
            <Link href="/news" className={styles._li}>
              Новости
            </Link>
            <NavSelector />
            <p onClick={() =>  router.push("/contacts")} className={styles._li}>
              Контакты
            </p>
          </ul>
        </nav>
      ) : null}
    </div>
  );
};

export default ClientNavMenu;
