import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <div className="text-gray-200 z-50 h-screen bg-[#1C1C1C] p-4 cursor-pointer">
      <h2 className="pb-8 flex justify-center text-2xl">Menu</h2>
      <ul>
        <li className="pb-2 mb-2">
          <details open>
            <summary>
              <Link to={"/cvs"}>CV</Link>
            </summary>
            <ul className="pl-4 pt-2">
              <li>Expériences</li>
              <li>Compétences</li>
              <li>Formations</li>
            </ul>
          </details>
        </li>
        <li className="pb-2 mb-2">
          <Link to={"/templates"}>Templates</Link>
        </li>
        <li className="pb-2 mb-2">
          <Link to={"/applications"}>Candidatures</Link>
        </li>
        <li className="pb-2 mb-2">
          <Link to={"/job-offers/new"} data-cy="create-job-offer-link">
            Créer une offres d'emploi{" "}
          </Link>
        </li>
        <li className="pb-2 mb-2">
          <Link to={"/enterprises"}> Entreprises stockées</Link>
        </li>
        <li className="pb-2 mb-2">
          <details open>
            <summary>Préparation à un entretien</summary>
            <ul className="pl-4 pt-2">
              <li>Questions</li>
              <li>Notes perso</li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  );
};
export default Menu;
