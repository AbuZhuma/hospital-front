import HeroSection from "@/widgets/home/heroSection/HeroSection";
import styles from "./page.module.css";
import { Metadata } from "next";
import AboutUsSection from "@/widgets/home/aboutUs/AboutUsSection";
import ServicesSection from "@/widgets/home/services/ServicesSection";
import TrustSection from "@/widgets/home/trusts/TrustSection";
import TrendNewSection from "@/widgets/home/trendNews/TrendNewSection";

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
