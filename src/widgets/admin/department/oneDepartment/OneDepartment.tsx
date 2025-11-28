"use client"
import React, { FC } from "react"
import styles from "./styles.module.scss"
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton"
import { IOneDepartment } from "./types"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/shared/hooks/useRedux"
import { deleteDepartment, deleteSubDepartment } from "@/services/store/departmentSlice/utils"


const OneDepartment: FC<IOneDepartment> = ({ department }) => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const handleDelete = () => {
    if (confirm("Удалить отдел?")) {
      dispatch(deleteDepartment(department.id))
    }
  }

  const handleSubDelete = (id: number) => {
    if (confirm("Удалить подотдел?")) {
      dispatch(deleteSubDepartment(id))
    }
  }

  return (
    <div className={styles.department}>
      <div className={styles.header}>
        <div className={styles.buttons}>
          <CustomButton paddings="9px" text="Добавить подотдел" onClick={() => router.push("/admin/department/create")} />
          <CustomButton
            variant="red_solid"
            paddings="9px"
            text="Удалить"
            onClick={handleDelete}
          />
        </div>
      </div>

      <div className={styles.subList}>
        {department.subDepartments?.length ? department.subDepartments?.map((sub) => (
          <div key={sub.id} className={styles.subItem}>
            <div className={styles.info}>
              <p className={styles._one}>
                <span>Название:</span> {sub.title}
              </p>
            </div>
            <div className={styles.actions}>
              <CustomButton
                variant="red_solid"
                paddings="9px"
                text="Удалить"
                onClick={() => handleSubDelete(sub.id)}
              />
            </div>
          </div>
        )) : <p>Под-отделений еще нет</p>}
      </div>
    </div>
  )
}

export default OneDepartment
