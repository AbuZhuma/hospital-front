"use client";
import CustomPage from "@/features/customPage/CustomPage";
import { getNewsById } from "@/services/store/newSlice/utils";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import NewsView from "@/widgets/client/news/newsView/NewsView";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const dispatch = useAppDispatch();
  const news = useAppSelector((state) => state.news.selectedNews);
  const params = useParams();

  useEffect(() => {
    if (params?.id) {
      dispatch(getNewsById({ id: +params.id }));
    }
  }, [params]);

  if (!news) return null;

  return (
    <CustomPage link="/news">
      <NewsView news={news} />
    </CustomPage>
  );
};

export default Page;
