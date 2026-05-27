import { FiUserPlus } from "react-icons/fi";
import LinkButton from "../components/ui/LinkButton";
import logoApp from "../assets/logo_apd.png";

const Home = () => {
  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <img
        src={logoApp}
        alt="logo"
        className=" mt-4 h-90 w-auto bg-transparent"
      />
      <div className="flex flex-col gap-4">
        <div className="text-center max-w-2xl mt-6 mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Votre espace pour centraliser vos candidatures.
          </h1>
          <p className="text-gray-400 text-lg">
            Suivez vos prospections, préparez vos entretiens et organisez votre
            recherche depuis un tableau de bord.
          </p>
        </div>
        <LinkButton to={"/login"}>
          <svg
            aria-label="Email icon"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          Connexion
        </LinkButton>
        <LinkButton to={"/signup"}>
          <FiUserPlus />
          Inscription
        </LinkButton>
      </div>
    </div>
  );
};

export default Home;
