import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import NewReview from "./pages/NewReview";

function ComingSoon({ title }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        This page is coming soon.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/new-review" element={<NewReview />} />
        <Route
          path="/history"
          element={<ComingSoon title="Review History" />}
        />
        <Route
          path="/review/:id"
          element={<ComingSoon title="Review Details" />}
        />
        <Route path="*" element={<ComingSoon title="Page Not Found" />} />
      </Routes>
    </DashboardLayout>
  );
}