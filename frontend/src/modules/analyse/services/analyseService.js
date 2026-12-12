import axiosInstance from "../../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../../services/api/endpoints";

export const analyzeCode = async (data) => {
    try {
        const response = await axiosInstance.post(
            API_ENDPOINTS.ANALYSE.ANALYZE,
            data
        );

        return response.data;

    } catch (error) {

        const message =
            error.response?.data?.message ||
            error.response?.data?.detail ||
            error.message ||
            "Something went wrong during code analysis.";

        throw new Error(message);
    }
};