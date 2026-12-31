import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => (
  <div className="flex flex-col h-full">
    <div className="p-2 flex gap-2">
      <Link to="/" className="[&.active]:font-bold">
        Home
      </Link>
    </div>
    <hr />
    <div className="flex-1">
      <Outlet />
    </div>
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
