import CustomPage from "@/features/customPage/CustomPage"
import styles from "./styles.module.scss"

const page = () => {
      return (
            <CustomPage title="Наши контакты">
                  <div className={styles.container}>
                        <div className={styles.top}>
                              <div className={styles.one}>
                                    <img src="/icons/Icon - Location(1).svg" alt="" />
                                    <p className={styles._title}>Адрес</p>
                                    <p className={styles._more}>ул. Тоголок Молдо 1</p>
                              </div>
                              <div className={styles.one}>
                                    <img src="/icons/Vector 189.svg" alt="" />
                                    <p className={styles._title}>Номер телефона</p>
                                    <p className={styles._more}>0709 905 511 Колл-центр</p>
                                    <p className={styles._more}>0312 621 014 Приемная</p>
                              </div>
                              <div className={styles.one}>
                                    <img src="/icons/Icon - Time(1).svg" alt="" />
                                    <p className={styles._title}>График работы</p>
                                    <p className={styles._more}>24/7</p>
                                    <p className={styles._more}>13:00 - 14:00 Обед</p>
                              </div>
                              <div className={styles.one}>
                                    <img src="/icons/Icon - Message(1).svg" alt="" />
                                    <p className={styles._title}>Факс номер</p>
                                    <p className={styles._more}>66 10 08</p>
                              </div>
                        </div>
                        <img src="/images/Map_Location.png" className={styles.c} alt="" />
                  </div>
            </CustomPage>
      )
}

export default page
