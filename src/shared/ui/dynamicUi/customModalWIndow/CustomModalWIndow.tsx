"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { useModal } from "@/shared/hooks/useModal";
import { componentsMap } from "../../../constants/modalComponents";

const CustomModalWindow = () => {
  const { isOpen, type, props, close } = useModal();
  const [closing, setClosing] = useState(false);

  if (!isOpen || !type) return null;

  const Component = componentsMap[type];
  if (!Component) return null;

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      close();
    }, 200); // совпадает с длительностью анимации
  };

  return (
    <div className={styles.backdrop} onClick={handleClose}>
      <div
        className={`${styles.modal} ${closing ? styles.modalClosing : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeButton} onClick={handleClose}>
          ✕
        </button>
        <Component {...props} />
      </div>
    </div>
  );
};

export default CustomModalWindow;
