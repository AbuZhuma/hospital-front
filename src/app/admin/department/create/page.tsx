import CustomPage from '@/features/customPage/CustomPage'
import CreateSubDepartment from '@/widgets/admin/department/createSubDepartment/CreateSubDepartMent'
import React from 'react'

const page = () => {
  return (
    <CustomPage link='/admin/department' title="Создание под-отделения">
      <CreateSubDepartment/>
    </CustomPage>
  )
}

export default page
