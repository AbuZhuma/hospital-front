import React from "react";
import styles from "./styles.module.scss";
import { IInfoBlock } from "./types";

const InfoBlock: React.FC<IInfoBlock> = ({ content }) => {
  return (
    <div className={styles.infoWrapper}>
      <div className={styles.content}>
        {content.map((item, index) => {
          if (item.name === "img" && typeof item.content === "string") {
            return (
              <img
                key={index}
                src={item.content}
                alt={`info-img-${index}`}
                className={styles.image}
              />
            );
          }

          if (item.name === "text" && typeof item.content === "string") {
            return (
              <p key={index} className={styles.text}>
                {item.content}
              </p>
            );
          }

          if (item.name === "table" && Array.isArray(item.content)) {
            return (
              <table key={index} className={styles.table}>
                <thead>
                  <tr>
                    <th>Наименование</th>
                    <th>Стоимость</th>
                  </tr>
                </thead>
                <tbody>
                  {(item.content as string[][]).map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
};

export default InfoBlock;
