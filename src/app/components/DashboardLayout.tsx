import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-8">
        <Outlet />
      </main>
    </div>
  );
}
