"use client";
import CustomPage from "@/features/customPage/CustomPage";
import { OrderTabs } from "./constants";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";
import { useRouter } from "next/navigation";

const Order = () => {
  const { state, back, canGoBack } = useOrderTabsMethods();
  const router = useRouter();
  const onBack = () => {
    if (canGoBack) {
      back();
    } else {
      router.push("/");
    }
  };
  return (
    <CustomPage backTitle="Вернутся назад" onBack={onBack} title={state.title}>
      {OrderTabs[state.tab]}
    </CustomPage>
  );
};

export default Order;
