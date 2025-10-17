"use client";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { openModal, closeModal } from "@/services/store/modalSlice";
import { ModalPropsMap } from "@/services/types/modal";

export const useModal = () => {
  const dispatch = useAppDispatch();
  const { isOpen, type, props } = useAppSelector((state) => state.modal);

  return {
    isOpen,
    type,
    props,
    open: <K extends keyof ModalPropsMap>(type: K, props?: ModalPropsMap[K]) =>
      dispatch(openModal({ type, props })),
    close: () => dispatch(closeModal())
  };
};
