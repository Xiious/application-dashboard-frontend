import { Link } from "react-router-dom";
import logo from "../../assets/logo_apd_notxtnobg.png";

const LinkButton = ({
  children,
  to,
}: {
  children: React.ReactNode;
  to: string;
}) => {
  return (
    <Link
      to={to}
      className="btn bg-slate-900/40  text-gray-200 border-gray-400"
    >
      {children}
    </Link>
  );
};
export const HomeLink = ({ className }: { className?: string }) => {
  return (
    <Link
      to={"/"}
      className={`flex bg-transparent items-center justify-center transition-transform hover:scale-105 m-4 ${className}`}
    >
      <img
        className="w-full h-full object-contain"
        src={logo}
        alt="Retour à la page d'accueil"
      />
    </Link>
  );
};

export default LinkButton;
HomeLink;
