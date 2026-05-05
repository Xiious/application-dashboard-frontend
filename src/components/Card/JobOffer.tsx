import type { IJobOffer } from "../../types/jobOffer.types";
import Generic from "./Generic";

interface IJobOfferInfo {
  jobOffer: IJobOffer;
}
export const JobOffer = ({ jobOffer }: IJobOfferInfo) => {
  return (
    <div className="mb-6">
      <Generic title="Offre d'emploi :" className="h-2/6">
        <ul>
          <li>Lien vers l'offre : {jobOffer.source_link}</li>
          <li>Intitulé : {jobOffer.title}</li>
          <li>Déscription : {jobOffer.description}</li>
          <li>Type de contrat : {jobOffer.contractType}</li>
          <li>Lieu : {jobOffer.location}</li>
          <li>technologies : {jobOffer.technologies}</li>
          <li>Salaire :{jobOffer.salary}</li>
        </ul>
      </Generic>
    </div>
  );
};
