import { toast } from "sonner";
import { getSessionGeneration } from "./sessionGeneration.js";

export const notify = {
  success: (message) => toast.success(message),
  error: (message) => toast.error(message),
  warning: (message) => toast.warning(message),
  info: (message) => toast.info(message),
  dismiss: () => toast.dismiss(),
};

const getErrorMessage = (error, fallback) => {
  const { status, data } = error.response ?? {};
  if (data?.message === "EMAIL_ALREADY_EXISTS") {
    return "An account with this email already exists.";
  }
  // Only display messages from the API's structured error response.
  if (
    data?.success === false &&
    typeof data.message === "string" &&
    data.message.trim() &&
    data.message.length <= 300 &&
    ((status >= 400 && status < 500) || status === 502 || status === 503)
  ) {
    return data.message;
  }
  return fallback;
};

// Use for explicit user mutations only, never for routine GET requests.
export const notifyMutation = async (
  request,
  successMessage,
  failureMessage,
) => {
  const generation = getSessionGeneration();
  try {
    const result = await request();
    if (result?.success !== true) throw new Error("Unexpected API response");
    if (generation === getSessionGeneration() && successMessage) {
      notify.success(result.message || successMessage);
    }
    return result;
  } catch (error) {
    if (generation === getSessionGeneration()) {
      const message = getErrorMessage(error, failureMessage);
      if (error.response?.status === 429) notify.warning(message);
      else notify.error(message);
    }
    throw error;
  }
};
