import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import CompetitivePage from "../pages/CompetitivePage";
import AnalysePage from "../pages/AnalysePage";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/competitive" element={<CompetitivePage />} />
            <Route path="/analyse" element={<AnalysePage />} />
        </Routes>
    );
}

export default AppRoutes;