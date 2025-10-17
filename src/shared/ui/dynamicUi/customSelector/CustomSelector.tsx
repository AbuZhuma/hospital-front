"use client";
import { FC, useState, useMemo } from "react";
import styles from "./styles.module.scss";
import { ICustomSelector } from "./types";

const CustomSelector: FC<ICustomSelector> = ({
  title,
  icon = true,
  paddings = "13px 15px",
  width = "200px",
  options,
  statics = false,
  onSelect,
  search = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    setSearchValue("");
    onSelect?.(option);
  };

  const filteredOptions = useMemo(() => {
    if (!search || !searchValue.trim()) return options;
    return options.filter((opt) => opt.toLowerCase().includes(searchValue.toLowerCase()));
  }, [options, search, searchValue]);

  return (
    <div className={styles.selectorWrapper}>
      <div
        className={`${styles.selectorHeader} ${isOpen ? styles.active : ""}`}
        style={{ padding: paddings, width }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {search && isOpen ? (
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Поиск..."
            className={styles.searchInput}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={styles.selectedValue}>
            {selectedOption && !statics ? selectedOption : title}
          </span>
        )}
        {icon ? (
          <img
            className={`${styles.icon} ${isOpen ? styles.icon_rotate : ""}`}
            src="/icons/expand_down.svg"
            alt=""
          />
        ) : null}
      </div>

      {isOpen && (
        <div className={styles.optionsList}>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, index) => (
              <div
                key={index}
                className={`${styles.option} ${selectedOption === option ? styles.selected : ""}`}
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </div>
            ))
          ) : (
            <div className={styles.noResults}>Нет результатов</div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomSelector;
