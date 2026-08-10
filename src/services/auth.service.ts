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
  password: string,
  phone?: string,
  birthDate?: string
) => {
  const response = await API.post(
    "/auth/register/patient",
    {
      name,
      email,
      password,
      phone,
      birthDate,
    }
  );

  return response.data;
};

export const registerDentist = async (
  name: string,
  email: string,
  password: string,
  specialty?: string,
  licenseNumber?: string,
  phone?: string,
  yearsOfExperience?: number,
  location?: string,
  description?: string
) => {
  const response = await API.post("/auth/register/dentist", {
    name,
    email,
    password,
    specialty,
    licenseNumber,
    phone,
    yearsOfExperience,
    location,
    description,
  });

  return response.data;
};
