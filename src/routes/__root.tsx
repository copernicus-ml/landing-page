import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => (
  <div className="flex flex-col h-full divide-y">
    <div className="p-2 flex gap-2">
      <Link to="/" className="[&.active]:font-bold">
        Home
      </Link>
    </div>
    <div className="flex-1 flex justify-center">
      <div className="max-w-[2200px] h-full w-full">
        <Outlet />
      </div>
    </div>
    <div className="h-10 flex gap-2">Copernicus ML {new Date().getFullYear()}</div>
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
