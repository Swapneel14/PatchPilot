
import { useState } from "react";
import { analyzeCode } from "../services/analyseService";

const useAnalyse = () => {

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const analyze = async (data) => {

        setLoading(true);
        setError(null);
        setResult(null);

        try {

            const response = await analyzeCode(data);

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
        analyze,
        resetAnalysis
    };
};

export default useAnalyse;
