"use client";
import { FC, useState, useMemo, useEffect, useRef } from "react";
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
  onMiltipleSelect,
  search = false,
  multiple = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const selectorRef = useRef<HTMLDivElement>(null);

  const handleOptionClick = (option: string) => {
    if (multiple) {
      let updated: string[];
      if (selectedOptions.includes(option)) {
        updated = selectedOptions.filter((o) => o !== option);
      } else {
        updated = [...selectedOptions, option];
      }
      setSelectedOptions(updated);
      onMiltipleSelect?.(updated);
    } else {
      setSelectedOption(option);
      setIsOpen(false);
      setSearchValue("");
      onSelect?.(option);
    }
  };

  const filteredOptions = useMemo(() => {
    if (!search || !searchValue.trim()) return options;
    return options.filter((opt) =>
      opt.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [options, search, searchValue]);

  // Сбрасываем выбранное, если options изменились
  useEffect(() => {
    if (!multiple) setSelectedOption(null);
    else setSelectedOptions([]);
  }, [options, multiple]);

  // Закрытие селектора при клике вне него
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectorRef.current &&
        !selectorRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.selectorWrapper} ref={selectorRef}>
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
            {multiple
              ? selectedOptions.length
                ? selectedOptions.join(", ")
                : title
              : selectedOption && !statics
              ? selectedOption
              : title}
          </span>
        )}
        {icon && (
          <img
            className={`${styles.icon} ${isOpen ? styles.icon_rotate : ""}`}
            src="/icons/expand_down.svg"
            alt=""
          />
        )}
      </div>

      {isOpen && (
        <div className={styles.optionsList}>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, index) => (
              <div
                key={index}
                className={`${styles.option} ${
                  multiple
                    ? selectedOptions.includes(option)
                      ? styles.selected
                      : ""
                    : selectedOption === option
                    ? styles.selected
                    : ""
                }`}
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
