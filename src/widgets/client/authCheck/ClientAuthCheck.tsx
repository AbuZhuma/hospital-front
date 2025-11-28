"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getMe, refreshTokens } from "@/services/store/userSlice/utils";
import { getAllServices } from "@/services/store/serviceSlice/utils";
import { selectIsSigned } from "@/services/store/userSlice/userSlice";
import { setAuthToken } from "@/services/api/axiosInstance";
import { getAllNews } from "@/services/store/newSlice/utils";
import { getAllDepartments } from "@/services/store/departmentSlice/utils";

export const setupAxios = () => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) setAuthToken(token);
  }
};

const ClientAuthCheck = () => {
  const dispatch = useAppDispatch();
  const { accessToken, refreshToken, user } = useAppSelector((state) => state.user);
  const { news } = useAppSelector((state) => state.news);
  const isSigned = useAppSelector(selectIsSigned);

  useEffect(() => {
    setupAxios();
  }, []);

  useEffect(() => {
    if (refreshToken) {
      dispatch(refreshTokens());
      setupAxios();
    }
  }, [refreshToken, accessToken, dispatch]);

  useEffect(() => {
    if (accessToken && !user) {
      dispatch(getMe());
    }
  }, [accessToken, user, dispatch]);

  useEffect(() => {
    dispatch(getAllServices());
    dispatch(getAllNews());
    dispatch(getAllDepartments())
  }, [dispatch, accessToken, isSigned]);

  return null;
};

export default ClientAuthCheck;
