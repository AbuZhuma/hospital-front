import { FC, useEffect } from "react"
import styles from "./styles.module.scss"
import { IOneDepStaff } from "./types"
import { publicBackendUrl } from "@/shared/constants/url"

const OneStaff:FC<IOneDepStaff> = ({staff}) => {
      useEffect(() => {
            console.log(publicBackendUrl+staff.image);
            
      }, [])
      return (
            <div className={styles.container}>
                  <img src={`${publicBackendUrl}/uploads/staff/${staff.image}`} alt="" />
                  <p>{staff.full_name}</p>
            </div>
      )
}

export default OneStaff
