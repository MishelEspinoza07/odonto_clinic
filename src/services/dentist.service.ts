import API from "../api";
import type { Dentist } from "../interfaces/dentist.interfaces";

export const getDentists = async (): Promise<Dentist[]> => {
  const response = await API.get("/dentists");

  return response.data;
};

export const getPendingDentists =
  async (): Promise<Dentist[]> => {
    const response =
      await API.get("/dentists/pending");

    return response.data;
  };

export const approveDentist =
  async (id: number) => {
    const response =
      await API.put(
        `/dentists/${id}/approve`
      );

    return response.data;
  };

export const rejectDentist =
  async (id: number) => {
    const response =
      await API.put(
        `/dentists/${id}/reject`
      );

    return response.data;
  };

export const getDentistById =
  async (
    id: number
  ): Promise<Dentist> => {

    const response =
      await API.get(
        `/dentists/${id}`
      );

    return response.data;
  };

