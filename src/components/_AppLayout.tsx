import Navbar from "@component/Navbar";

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
    </div>
  );
};