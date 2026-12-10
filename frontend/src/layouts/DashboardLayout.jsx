import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#09090b]">
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Navbar />

        <main className="mx-auto max-w-[1600px] p-8">
          {children}
        </main>
      </div>
    </div>
  );
}