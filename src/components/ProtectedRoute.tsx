import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../store/useAuthStore";
import Drawer from "./Drawer";
import Header from "./Header";

const ProtectedRoute = () => {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(true);

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return (
    <div className="min-h-screen w-full bg-stone-50 text-stone-900">
      <Header
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
      />

      <div className="flex min-h-[calc(100vh-4rem)] w-full">
        <Drawer open={drawerOpen} />

        <main className="w-full flex-1 pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ProtectedRoute;
