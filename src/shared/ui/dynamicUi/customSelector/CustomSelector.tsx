"use client";
import { FC, useState } from "react";
import styles from "./styles.module.scss";
import { ICustomSelector } from "./types";

const CustomSelector: FC<ICustomSelector> = ({ title, options, statics = false, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    onSelect?.(option);
  };

  return (
    <div className={styles.selectorContainer}>
      <div className={styles.selectorHeader} onClick={() => setIsOpen(!isOpen)}>
        <span className={styles.selectedValue}>
          {selectedOption && !statics ? selectedOption : title}
        </span>
        <img className={isOpen ? styles.icon_rotate : ""} src="/icons/expand_down.svg" alt="" />
      </div>

      {isOpen && (
        <div className={styles.optionsList}>
          {options.map((option, index) => (
            <div
              key={index}
              className={`${styles.option} ${selectedOption === option ? styles.selected : ""}`}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelector;
