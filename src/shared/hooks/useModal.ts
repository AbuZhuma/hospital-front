"use client";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { openModal, closeModal } from "@/shared/store/modalSlice";

export const useModal = () => {
  const dispatch = useAppDispatch();
  const { isOpen, type, props } = useAppSelector((state) => state.modal);

  return {
    isOpen,
    type,
    props,
    open: (type: string, props?: Record<string, object>) => dispatch(openModal({ type, props })),
    close: () => dispatch(closeModal())
  };
};
