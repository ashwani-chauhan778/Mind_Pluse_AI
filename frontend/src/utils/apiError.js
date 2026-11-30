export const getApiError = (error) => {

    if (!error.response) {
        return "Unable to connect to the server. Please try again.";
    }

    const status = error.response.status;
    const detail = error.response.data?.detail;

    if (status === 500 || status === 503) {
        return "Server is temporarily unavailable. Please try again.";
    }

    if (typeof detail === "string") {
        return detail;
    }

    if (Array.isArray(detail)) {
        return detail
            .map((item) => item.msg)
            .filter(Boolean)
            .join(". ");
    }

    return "Something went wrong. Please try again.";
};