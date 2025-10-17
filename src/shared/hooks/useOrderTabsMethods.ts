import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { setTab, goBack } from "@/services/store/orderSlice";

export const useOrderTabsMethods = () => {
  const dispatch = useAppDispatch();
  const state = useAppSelector((state) => state.order);

  return {
    set: (tab: string) => {
      dispatch(setTab(tab));
    },
    back: () => {
      dispatch(goBack());
    },
    canGoBack: !!state.history?.prev,
    state
  };
};
