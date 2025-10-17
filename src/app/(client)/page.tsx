import HeroSection from "@/widgets/client/home/heroSection/HeroSection";
import styles from "./page.module.css";
import { Metadata } from "next";
import AboutUsSection from "@/widgets/client/home/aboutUs/AboutUsSection";
import ServicesSection from "@/widgets/client/home/services/ServicesSection";
import TrustSection from "@/widgets/client/home/trusts/TrustSection";
import TrendNewSection from "@/widgets/client/news/trendNews/TrendNewSection";

export const metadata: Metadata = {
  title: "Название вашего приложения",
  description: "Описание вашего приложения"
};

export default function Home() {
  return (
    <div className={styles.page}>
      <HeroSection />
      <AboutUsSection />
      <ServicesSection />
      <TrustSection />
      <TrendNewSection />
    </div>
  );
}
