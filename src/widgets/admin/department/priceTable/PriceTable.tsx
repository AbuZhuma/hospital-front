import { FC, useState } from "react"
import styles from "./styles.module.scss"
import { IPriceTable } from "./types"

const PriceTable: FC<IPriceTable> = ({ services }) => {
  const itemsPerPage = 15
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(services.subServices.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = services.subServices.slice(startIndex, startIndex + itemsPerPage)

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Наименование</th>
            <th>Длительность</th>
            <th>Стоимость</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map(sub => (
            <tr key={sub.sub_id}>
              <td>{sub.name}</td>
              <td>{sub.duration} мин</td>
              <td>{sub.price} сом</td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={styles.pageButton}
          >
            ← Назад
          </button>

          <span className={styles.pageInfo}>
            Страница {currentPage} из {totalPages}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={styles.pageButton}
          >
            Вперёд →
          </button>
        </div>
      )}
    </div>
  )
}

export default PriceTable
