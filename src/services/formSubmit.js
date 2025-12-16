import { postData } from "./apiAxios";

export const submitForm = async (endpoint, data, onSuccess, onError) => {
  try {
    const response = await postData(endpoint, data);
    if (onSuccess) onSuccess(response);
  } catch (error) {
    if (onError) onError(error);
  }
};
