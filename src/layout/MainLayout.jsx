import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/sections/Header";
import ErrorBoundary from "../components/common/ErrorBoundary";

const MainLayout = () => {
  const location = useLocation();
  return (
    <>
      <Header />
      <main className="flex-grow">
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
    </>
  );
};

export default MainLayout;
