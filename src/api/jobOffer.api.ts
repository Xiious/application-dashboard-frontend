import { axiosInstance } from "./axiosInstance";
import {
  type JobOfferData,
  type JobOfferReviewData,
} from "../schemas/jobOffer.schema";

export const postJobOffer = async (data: JobOfferData) => {
  try {
    const res = await axiosInstance.post(`/job-offer/analyze`, {
      textToSend: data.userInput,
    });
    return res.data;
  } catch (error) {
    throw new Error("echec de la communication avec le serveur");
  }
};

export const saveJobOfferReview = async (data: JobOfferReviewData) => {
  try {
    const res = await axiosInstance.post(`/job-offer`, data);
    return res.data;
  } catch (error) {
    throw new Error("Échec de l'enregistrement de l'offre d'emploi");
  }
};
