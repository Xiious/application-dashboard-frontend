type ButtonType = "button" | "submit" | "reset" | undefined;

const Button = ({
  children,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: ButtonType;
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="btn bg-base-200  text-gray-200 border-base-content/20"
    >
      {children}
    </button>
  );
};

export default Button;
