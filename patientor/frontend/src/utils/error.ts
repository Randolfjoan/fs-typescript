import axios from "axios";

export const getErrorMessage = (error: unknown, fallback = "Unknown error"): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === "string" && data.trim() !== "") {
      return data.replace("Something went wrong. Error: ", "");
    }

    if (data && typeof data === "object" && "error" in data) {
      const err = (data as { error: unknown }).error;
      if (typeof err === "string") {
        return err;
      }
      if (Array.isArray(err)) {
        const messages = err.map((item: unknown) => {
          if (item && typeof item === "object" && "message" in item) {
            const issue = item as { path?: unknown; message?: unknown };
            const path = Array.isArray(issue.path) ? issue.path.join(".") : "";
            const message = String(issue.message);
            return path ? `${path}: ${message}` : message;
          }
          return JSON.stringify(item);
        });
        if (messages.length > 0) {
          return messages.join("; ");
        }
      }
    }

    return error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
