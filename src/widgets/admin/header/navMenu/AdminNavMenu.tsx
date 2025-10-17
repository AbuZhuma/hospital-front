"use client";

import { useEffect } from "react";
import SearchWithCode from "../search/SearchWithCode";
import styles from "./styles.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AdminNavMenu = () => {
  const pathname = usePathname();

  const links = [
    { href: "/admin", label: "Записи" },
    { href: "/admin/services", label: "Услуги" },
    { href: "/admin/news", label: "Новости" },
    { href: "/admin/patients", label: "Пациенты" },
    { href: "/admin/staff", label: "Сотрудники" },
  ];
  return (
    <nav className={styles.nav}>
      <ul className={styles._ul}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`${styles._li} ${pathname === link.href ? styles.active : ""}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <SearchWithCode />
      </ul>
    </nav>
  );
};

export default AdminNavMenu;
