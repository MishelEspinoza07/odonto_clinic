import API from "../api";

export const login = async (email: string, password: string) => {
  const response = await API.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};

export const registerPatient = async (
  name: string,
  email: string,
  password: string
) => { 
  const response = await API.post(
    "/auth/register/patient",
    {
      name,
      email,
      password,
    }
  );

  return response.data;
};

export const registerDentist = async (
  name: string,
  email: string,
  password: string
) => {
  const response = await API.post("/auth/register/dentist", {
    name,
    email,
    password,
  });

  return response.data;
};
