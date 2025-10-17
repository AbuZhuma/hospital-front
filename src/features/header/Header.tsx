"use client";
import styles from "./styles.module.scss";
import ClientHeaderTop from "../../widgets/client/header/top/ClientHeaderTop";
import ClientHeaderBottom from "../../widgets/client/header/bottom/ClientHeaderBottom";
import { useMedia } from "@/shared/hooks/useMedia";
import { useIsAdminRoute } from "@/shared/hooks/useIsAdminRoute";
import AdminHeaderBottom from "@/widgets/admin/header/bottom/AdminHeaderBottom";
import AdminHeaderTop from "@/widgets/admin/header/top/AdminHeaderTop";

const Header = () => {
  const { type } = useMedia();
  const isAdminRoute = useIsAdminRoute();
  return (
    <header className={styles.header}>
      {isAdminRoute ? <AdminHeaderTop /> : <ClientHeaderTop />}
      {type === "desktop" && !isAdminRoute ? <ClientHeaderBottom /> : null}
      {isAdminRoute ? <AdminHeaderBottom /> : null}
    </header>
  );
};

export default Header;
