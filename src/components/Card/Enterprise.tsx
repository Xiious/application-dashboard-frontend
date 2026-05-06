import type { IEnterprise } from "../../types/enterprise.types";
import Generic from "./Generic";

interface IEnterpriseInfo {
  enterprise: IEnterprise;
}
const Enterprise = ({ enterprise }: IEnterpriseInfo) => {
  return (
    <Generic title="Entreprise :" className="h-full mb-6">
      <ul className="flex flex-col gap-2">
        <li className="">Nom : {enterprise.name}</li>
        <li className="line-clamp-4">Déscription : {enterprise.description}</li>
        <li className="">
          Technologie utilisé : {enterprise.technical_information}
        </li>
        <li className="">Contact : {enterprise.contact_information}</li>
      </ul>
    </Generic>
  );
};
export default Enterprise;
