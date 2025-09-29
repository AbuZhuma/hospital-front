import "@/shared/styles/main.scss";
import AppProvider from "./providers/AppProvider";
import Header from "@/features/header/Header";
import Footer from "@/features/footer/Footer";
import NavDropDawn from "@/widgets/stagesNav/dropDawn/NavDropDawn";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <AppProvider>
            <Header />
            <NavDropDawn />
            {children}
            <Footer />
          </AppProvider>
        </div>
      </body>
    </html>
  );
}
