import axios from "../Axios";

export const getApiErrorMessage = (error) =>
  error.response && error.response.data.message
    ? error.response.data.message
    : error.message;

export const getAuthHeaders = (getState) => {
  const {
    userSignin: { userInfo },
  } = getState();
  return { headers: { Authorization: `Bearer ${userInfo.token}` } };
};

export const apiGet = (url, getState) =>
  axios.get(url, getAuthHeaders(getState));

export const apiPost = (url, body, getState) =>
  axios.post(url, body, getAuthHeaders(getState));

export const apiPut = (url, body, getState) =>
  axios.put(url, body, getAuthHeaders(getState));
