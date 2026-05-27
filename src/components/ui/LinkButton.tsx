import { Link } from "react-router-dom";

const LinkButton = ({
  children,
  to,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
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

export default LinkButton;
