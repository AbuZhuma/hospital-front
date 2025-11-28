"use client"
import React, { FC, useEffect, useState } from "react"
import { IDepartmentList } from "./types"
import styles from "./styles.module.scss"
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton"
import OneDepartment from "../oneDepartment/OneDepartment"
import { useModal } from "@/shared/hooks/useModal"

const DepartmentsList: FC<IDepartmentList> = ({ list }) => {
  const [active, setActive] = useState<number | null>(null)
  const { open } = useModal()

  useEffect(() => {
    console.log(list);
    
    if(list[0]){
        setActive(list[0].id)
    }
  }, [list])
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <CustomButton paddings="10px" text='Создать отделение' variant="white" onClick={() => open("createDepartment")} />
        {list.map((dep) => (
          <CustomButton
            key={dep.id}
            variant={dep.id === active ? "blue" : "white"}
            paddings="10px"
            text={dep.title}
            onClick={() => setActive(dep.id)}
          />
        ))}
      </div>

      <div className={styles.list}>
        {list.length ? list.map(
          (dep) =>
            active === dep.id && <OneDepartment key={dep.id} department={dep} />
        ) : <p>Отделений еще нет</p>}
      </div>
    </div>
  )
}

export default DepartmentsList
