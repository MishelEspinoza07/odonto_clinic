import API from "../api";

export const getMyProfile = async () => {
  const res = await API.get("/users/me");
  return res.data;
};

export const updateMyProfile = async (data: any) => {
  const res = await API.put("/users/me", data);
  return res.data;
};