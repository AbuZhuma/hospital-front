"use client"
import CustomPage from '@/features/customPage/CustomPage'
import styles from "./styles.module.scss";
      import CustomButton from '@/shared/ui/dynamicUi/customButton/CustomButton';
import { useModal } from '@/shared/hooks/useModal';
import { useRouter } from 'next/navigation';
import DepartmentsList from '@/widgets/admin/department/departmentsList/DepartmentsList';
import { useAppSelector } from '@/shared/hooks/useRedux';

const page = () => {
      const { open } = useModal()
      const router = useRouter()
      const {departments} = useAppSelector((state) => state.department)
      
      return (
            <CustomPage noLink title="Отделения">
                  <div className={styles.container}>
                        <DepartmentsList list={departments ? departments : []}/>
                  </div>
            </CustomPage>
      )
}

export default page