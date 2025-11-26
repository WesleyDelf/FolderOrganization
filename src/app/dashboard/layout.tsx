import SideBar from "@/components/layout/sidebar.tsx";
import NavBar from "@/components/layout/navbar.tsx";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SideBar />
      <main className="flex-1">
        <NavBar />
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}