import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { createRootRoute, Outlet } from "@tanstack/react-router";

const RootLayout = () => (
  <div className="flex flex-col h-full divide-y overflow-x-hidden">
    <div className="w-full h-11 flex justify-center">
      <Header />
    </div>
    <div className="flex-1 flex justify-center">
      <div className="max-w-(--window-max-width) h-full w-full">
        <Outlet />
      </div>
    </div>
    <div className="w-full h-10 flex justify-center">
      <Footer />
    </div>
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
