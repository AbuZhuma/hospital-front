import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { setTab, setTitle, goBack } from "@/shared/store/orderSlice";

export const useOrderTabsMethods = () => {
  const dispatch = useAppDispatch();
  const state = useAppSelector((state) => state.order);

  return {
    set: (title: string, tab: string) => {
      dispatch(setTitle(title));
      dispatch(setTab(tab));
    },
    back: () => {
      dispatch(goBack());
    },
    canGoBack: !!state.history?.prev,
    state
  };
};
