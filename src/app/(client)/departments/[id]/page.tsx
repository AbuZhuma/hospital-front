"use client"
import CustomPage from "@/features/customPage/CustomPage"
import { getSubDepartmentById } from "@/services/store/departmentSlice/utils"
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux"
import { useParams } from "next/navigation"
import { useEffect } from "react"
import styles from "./styles.module.scss"
import OneContent from "@/widgets/admin/department/oneContent/OneContent"
import OneStaff from "@/widgets/admin/department/oneStaff/OneStaff"
import DepStaffList from "@/widgets/admin/department/staffList/DepStaffList"
import PriceTable from "@/widgets/admin/department/priceTable/PriceTable"

const page = () => {
      const params = useParams()
      const dispatch = useAppDispatch()
      const subDep = useAppSelector((state) => state.department.selectedSubDepartment)

      useEffect(() => {
            if (params.id) {
                  dispatch(getSubDepartmentById({id: Number(params.id)}))
            }
      }, [params])
      useEffect(() => {
            console.log(subDep);
            
      }, [subDep])
      if(!subDep) return null
      return (
            <CustomPage >
                  <div className={styles.container}>
                        <OneContent content={{type: "text1",content:subDep.title}}/>
                        {subDep?.content.map((el, i) => {
                              return <OneContent content={el} key={i}/>
                        })}
                        {subDep?.staff.length ? <DepStaffList staffList={subDep.staff}/> : null}
                        {subDep?.service ? <PriceTable services={subDep.service}/> : null}
                  </div>
            </CustomPage>
      )
}

export default page
