import "@/shared/styles/main.scss";
import Header from "@/features/header/Header";
import Footer from "@/features/footer/Footer";
import NavDropDawn from "@/widgets/client/stagesNav/dropDawn/NavDropDawn";
import AppProvider from "../providers/AppProvider";
import { Toaster } from "react-hot-toast";
import ClientAuthCheck from "@/widgets/client/authCheck/ClientAuthCheck";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <AppProvider>
            <ClientAuthCheck />
            <Header />
            <NavDropDawn />
            {children}
            <Toaster position="top-right" reverseOrder={false} />
            <Footer />
          </AppProvider>
        </div>
      </body>
    </html>
  );
}
