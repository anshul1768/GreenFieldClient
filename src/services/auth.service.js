import api from "../utils/axios";

export const adminRegister = async (credentials) => {
  const response = await api.post(
    "/api/admin/register",
    credentials
  );

  return response.data;
};

export const adminLogin = async (credentials) => {
  const response = await api.post(
    "/api/admin/login",
    credentials
  );

  return response.data;
};