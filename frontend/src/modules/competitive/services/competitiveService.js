import axiosInstance from "../../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../../services/api/endpoints";


export const analyzeCompetitiveCode = async (data) => {
    try {
        const response = await axiosInstance.post(
            API_ENDPOINTS.COMPETITIVE.ANALYZE,
            data
        );

        return response.data;

    } catch (error) {
        const message =
            error.response?.data?.message ||
            error.response?.data?.detail ||
            error.message ||
            "Something went wrong during competitive analysis.";

        throw new Error(message);
    }
};