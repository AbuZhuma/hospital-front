import React, { FC } from 'react'
import { IDepStaffList } from './types'
import OneStaff from '../oneStaff/OneStaff'
import styles from "./styles.module.scss"

const DepStaffList: FC<IDepStaffList> = ({ staffList }) => {
      return (
            <div className={styles.container}>
                  <p className={styles.head}>Наши специалисты</p>
                  <div className={styles.body}>
                        {staffList?.map((el, i) => {
                              return <OneStaff staff={el} key={i} />
                        })}
                  </div>
            </div>
      )
}

export default DepStaffList
