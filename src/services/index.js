import axiosInstance from "../helper/axiosInstance/axiosInstance";
import { decode } from "js-base64";
import Cookies from "js-cookie";

const setSession = (token) => {
  if (token) {
    localStorage.setItem("_t", token);
  } else {
    localStorage.removeItem("_t");
    localStorage.removeItem("persist:auth");
    localStorage.removeItem("expTime");
    localStorage.removeItem("lastRoute");
    // remove the blanket localStorage.clear()
  }
};
// const setSession = (token) =>
//   token ? localStorage.setItem("_t", token) : localStorage.removeItem("_t");

export const defaultLogin = async (values) => {
  const { data } = await axiosInstance.post(`api/Auth/login`, values);
  data.token && setSession(data.token);
  return data;
};

export const defaultOtpVerify = async (values) => {
  const { data } = await axiosInstance.post(`api/Auth/verify-2fa`, values);

  data.token && setSession(data.token);
  return data;
};

export const defaultLogOut = async () => setSession(null);

export const defaultSignUp = async (values) => {
  const { data } = await axiosInstance.post(`api/Account/register`, values);
  return data;
};

export const getUserDetails = () => {
  const pageUrls = localStorage.getItem("pageUrl");
  if (!pageUrls) return false;
  return JSON.parse(pageUrls);
};
// user
// export const getUser = () => {
//   const token = localStorage.getItem("_t");
//   if (!token) return false;
//   return JSON.parse(decode(token.split(".")[1]));
// };

export const getUser = () => {
  const token = localStorage.getItem("_t");
  if (!token) return false;
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(window.atob(base64))));
  } catch (e) {
    console.error("Failed to decode token", e);
    return false;
  }
};

export const logout = () => {
  Cookies.remove("user");
};

export const getLastLoggegInUser = () => {
  const user = Cookies.get("user");
  return user ? JSON.parse(user) : null;
};
