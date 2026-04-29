import { FiUserPlus } from "react-icons/fi";
import LinkButton from "../components/ui/LinkButton";

const Home = () => {
  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <img
        src="../src/assets/logo_apd.png"
        alt="logo"
        className=" mt-4 min-h-25 max-h-100 bg-transparent"
      />
      <div className="flex flex-col gap-4">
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
