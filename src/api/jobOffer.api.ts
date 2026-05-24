import { axiosInstance } from "./axiosInstance";
import { type JobOfferData } from "../schemas/jobOffer.schema";
import { useAuthStore } from "../store/authStore";

export const postJobOffer = async (data: JobOfferData) => {
  const token = useAuthStore.getState().accessToken;
  console.log(token);

  try {
    const res = await axiosInstance.post(`/job-offer`, {
      textToSend: data.userInput,
    });
    return res.data;
  } catch (error) {
    throw new Error("echec de la communication avec le serveur");
  }
};
