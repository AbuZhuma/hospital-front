"use client";
import SearchWithCode from "../search/SearchWithCode";
import styles from "./styles.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AdminNavMenu = () => {
  const pathname = usePathname();
  console.log(pathname);
  
  const links = [
    { href: "/admin/order", label: "Записи" },
    { href: "/admin/services", label: "Услуги" },
    { href: "/admin/news", label: "Новости" },
    { href: "/admin/patients", label: "Пациенты" },
    { href: "/admin/staff", label: "Сотрудники" },
    { href: "/admin/department", label: "Отделения" }
  ];

  return (
    <nav className={styles.nav}>
      <ul className={styles._ul}>
        {links.map((link) => {
          return (<li key={link.href}>
            <Link
              href={link.href}
              className={`${styles._li} ${pathname.includes(link.href) ? styles.active : ""}`}
            >
              {link.label}
            </Link>
          </li>
          )
        })}
        <SearchWithCode />
      </ul>
    </nav>
  );
};

export default AdminNavMenu;
