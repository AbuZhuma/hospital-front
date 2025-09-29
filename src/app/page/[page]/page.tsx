"use client";
import CustomPage from "@/features/customPage/CustomPage";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { initiaPages } from "./constants";

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const pageStr = params && typeof params.page === "string" ? params.page : "";
  const pageInfo = initiaPages[pageStr];

  useEffect(() => {
    if (!pageInfo?.content || !pageInfo?.title) {
      router.push("/");
    }
  }, [pageInfo, router]);

  if (!pageInfo?.content || !pageInfo?.title) {
    return null;
  }

  return <CustomPage title={pageInfo.title}>{pageInfo.content}</CustomPage>;
};

export default Page;
