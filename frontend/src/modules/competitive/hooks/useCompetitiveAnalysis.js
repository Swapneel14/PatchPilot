
import { useState } from "react";
import { analyzeCompetitiveCode } from "../services/competitiveService";

const useCompetitiveAnalysis = () => {

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const analyzeCode = async (data) => {

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await analyzeCompetitiveCode(data);

            setResult(response);

            return response;

        } catch (err) {

            setError(err.message);

            return null;

        } finally {
            setLoading(false);
        }
    };

    const resetAnalysis = () => {
        setResult(null);
        setError(null);
        setLoading(false);
    };

    return {
        result,
        loading,
        error,
        analyzeCode,
        resetAnalysis
    };
};

export default useCompetitiveAnalysis;
