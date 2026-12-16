import Footer from "@component/Footer";
import Navbar from "@component/Navbar";
// import Navbar from "@component/Navbar";

interface AppLayoutProps {
  children?: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = (
  { children }
) => {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};