import "@/shared/styles/main.scss";
import AppProvider from "../providers/AppProvider";
import Header from "@/features/header/Header";
import Footer from "@/features/footer/Footer";
import AdminAuthCheck from "@/widgets/admin/authCheck/AdminAuthCheck";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <AppProvider>
            <Header />
            <AdminAuthCheck />
            {children}
            <Footer />
            <Toaster position="top-right" reverseOrder={false} />
          </AppProvider>
        </div>
      </body>
    </html>
  );
}
