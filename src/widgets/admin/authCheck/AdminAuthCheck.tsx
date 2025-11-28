"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getAllStaff, getMeStaff, refreshStaffTokens } from "@/services/store/staffSlice/utils";
import { setAuthToken } from "@/services/api/axiosInstance";
import { getAllServices } from "@/services/store/serviceSlice/utils";
import { getAllPatients } from "@/services/store/patientSlice/utils";
import { getAllNews } from "@/services/store/newSlice/utils";
import { useIsAdminRoute } from "@/shared/hooks/useIsAdminRoute";
import { selectIsStaffSigned } from "@/services/store/staffSlice/staffSlice";
import { logout } from "@/services/store/userSlice/userSlice";
import { getAllDepartments } from "@/services/store/departmentSlice/utils";

const setupStaffAxios = () => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("staffAccessToken");
    if (token) setAuthToken(token);
  }
};

const StaffAuthCheck = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { accessToken, refreshToken, user, error } = useAppSelector((state) => state.staff);
  const isSigned = useAppSelector(selectIsStaffSigned);
  const isAdmin = useIsAdminRoute();

  const [initialized, setInitialized] = useState(false);
  const isRefreshing = useRef(false);

  useEffect(() => {
    setupStaffAxios();
  }, []);

  useEffect(() => {
    if (refreshToken && !isRefreshing.current) {
      isRefreshing.current = true;
      dispatch(refreshStaffTokens({ refreshToken })).finally(() => {
        setupStaffAxios();
        isRefreshing.current = false;
      });
    }
  }, [refreshToken, dispatch]);

  useEffect(() => {
    if (accessToken && !user) {
      dispatch(getMeStaff());
    }
  }, [accessToken, user, dispatch]);

  useEffect(() => {
    if (isSigned && !initialized) {
      setInitialized(true);
      dispatch(getAllServices());
      dispatch(getAllStaff());
      dispatch(getAllPatients());
      dispatch(getAllNews());
      dispatch(getAllDepartments())
    }
  }, [isSigned, initialized, dispatch, accessToken]);

  useEffect(() => {
    if (error === "no access") {
      dispatch(logout());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (isAdmin) {
      const noToken = !accessToken && !refreshToken && !user;
      if (noToken) {
        router.replace("/admin/login");
      }
    }
  }, [isAdmin, accessToken, refreshToken, user, router]);

  return null;
};

export default StaffAuthCheck;
