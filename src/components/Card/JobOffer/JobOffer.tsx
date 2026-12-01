import type { IJobOffer } from "../../../types/jobOffer.types";
import Generic from "../Generic";

interface IJobOfferInfo {
  jobOffer: IJobOffer;
}
const JobOffer = ({ jobOffer }: IJobOfferInfo) => {
  return (
    <Generic
      title="Offre d'emploi :"
      className="h-full overflow-hidden mb-6 text-gray-200"
    >
      <ul className="flex flex-col gap-2">
        <li>Lien vers l'offre : {jobOffer.source_link}</li>
        <li>Intitulé : {jobOffer.title}</li>
        <li className="line-clamp-2">Déscription : {jobOffer.description}</li>
        <li>Type de contrat : {jobOffer.contractType}</li>
        <li>Lieu : {jobOffer.location}</li>
        <li>technologies : {jobOffer.technologies}</li>
        <li>Salaire :{jobOffer.salary}</li>
      </ul>
    </Generic>
  );
};
export default JobOffer;
