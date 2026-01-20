// backend api call only

import axios from "./axios"; //IMPORTANT: import axios instance
import { API } from "./endpoints";

//registerData: any -> can be schema object
export const registerUser = async (registerData: any) => {
  try {
    const response = await axios.post(API.AUTH.REGISTER, registerData);
    return response.data;
  } catch (err: Error | any) {
    throw new Error(
      err.response?.data?.message || err.message || "Registration Failed"
    );
  }
};

export const loginUser = async (loginData: any) => {
  try {
    const response = await axios.post(API.AUTH.LOGIN, loginData);
    return response.data;
  } catch (err: Error | any) {
    throw new Error(
      err.response?.data?.message || err.message || "Login Failed"
    );
  }
};