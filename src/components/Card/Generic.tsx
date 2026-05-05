const Generic = ({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={` p-4 bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40 ${className || ""}`}
    >
      <h2 className="flex pb-4">{title}</h2>
      {children}
    </div>
  );
};

export default Generic;
