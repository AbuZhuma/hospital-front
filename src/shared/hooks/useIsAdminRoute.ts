"use client";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

export const useIsAdminRoute = () => {
  const pathname = usePathname();
  const isAdmin = useMemo(() => pathname?.startsWith("/admin"), [pathname]);

  return isAdmin;
};
