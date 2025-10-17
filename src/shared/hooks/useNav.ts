import { setActive, setOpen } from "../../services/store/navigationSlice";
import { useAppDispatch, useAppSelector } from "./useRedux";

export const useNav = () => {
  const dispatch = useAppDispatch();
  const state = useAppSelector((state) => state.nav);

  return {
    toggle: () => {
      dispatch(setOpen(!state.isOpen));
      dispatch(setActive(0));
    },
    setActive: (id: number) => {
      dispatch(setActive(id));
    },
    active: state.active,
    isOpen: state.isOpen
  };
};
