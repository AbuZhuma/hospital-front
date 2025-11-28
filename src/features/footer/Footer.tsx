"use client";

import MainLogo from "@/shared/ui/staticUi/mainLogo/MainLogo";
import styles from "./styles.module.scss";
import Link from "next/link";
import FooterOneInfo from "./ui/oneInfo/FooterOneInfo";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import FooterButton from "./ui/button/FooterButton";
import { useMedia } from "@/shared/hooks/useMedia";
import { useRouter } from "next/navigation";

const Footer = () => {
  const { type } = useMedia();
  const router = useRouter()

  return (
    <div className={styles.footer} id="footer">
      <div className={styles.collumn1}>
        <MainLogo variant="white" />
        <p className={styles.caring}>Мы заботимся о вашем здоровье</p>
        {type === "desktop" && (
          <Link href="/privacy" className={styles.link}>
            Политика конфиденциальности
          </Link>
        )}
      </div>

      <div className={styles.collumn2}>
        <FooterOneInfo icon="/icons/icon_location.svg" inner={[["ул. Тоголок Молдо 1"]]} />
        <FooterOneInfo icon="/icons/icon_time.svg" inner={[["24/7"], ["13:00 - 14:00", "Обед"]]} />
        <FooterOneInfo
          icon="/icons/icon_phone.svg"
          inner={[
            ["0709 905 511", "колл-центр"],
            ["0312 621 014", "Приемная"]
          ]}
        />
        <FooterOneInfo icon="/icons/icon_message.svg" inner={[["66 10 08 факс номер"]]} />
      </div>

      <div className={styles.collumn3}>
        <CustomButton paddings="15px 5px" onClick={() => router.push("/order")} icon variant="white" text="Записаться на услугу" />
        <p className={styles.mid}>Записывайтесь на наши услуги онлайн — быстро и удобно</p>
        <div className={styles.social}>
          <FooterButton color="rgba(57, 181, 74, 1)" text="WhatsApp" icon="/icons/ws.svg" />
          <FooterButton color="rgba(222, 61, 111, 1)" text="Instagram" icon="/icons/insta.svg" />
        </div>
        {type === "mobile" && (
          <Link href="/privacy" className={styles.link}>
            Политика конфиденциальности
          </Link>
        )}
      </div>
    </div>
  );
};

export default Footer;
