import type { IJobOffer } from "../../types/jobOffer.types";

interface IJobOfferInfo {
  jobOffer: IJobOffer;
}
export const JobOffer = ({ jobOffer }: IJobOfferInfo) => {
  return (
    <div className="flex flex-col gap-6 mb-6 w-full">
      <div className=" p-4 h-2/6 bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40">
        <h2 className="flex pb-4">Offre d'emploi :</h2>
        <ul>
          <li>Lien vers l'offre : {jobOffer.source_link}</li>
          <li>Intitulé : {jobOffer.title}</li>
          <li>Déscription : {jobOffer.description}</li>
          <li>Type de contrat : {jobOffer.contractType}</li>
          <li>Lieu : {jobOffer.location}</li>
          <li>technologies : {jobOffer.technologies}</li>
          <li>Salaire :{jobOffer.salary}</li>
        </ul>
      </div>
    </div>
  );
};
