import { useState } from "react";
import TextArea from "../../ui/TextArea";

type EditableTextareaProps = {
  label: string;
  value: string | undefined;
  registerProps: any;
};

const EditableTextarea = ({
  label,
  value,
  registerProps,
}: EditableTextareaProps) => {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <div className="w-4/5 mb-4">
        <TextArea
          id={registerProps.name}
          label={label}
          autoFocus
          {...registerProps}
          onBlur={(e: any) => {
            registerProps.onBlur(e);
            setIsEditing(false);
          }}
        />
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="w-4/5 mb-4 p-2 hover:bg-blue-900 rounded-lg cursor-pointer"
    >
      <span className="text-sm font-semibold text-gray-200 block mb-1">
        {label}
      </span>
      <p className="text-base text-gray-200 whitespace-pre-wrap">
        {value || "Cliquez pour ajouter du texte..."}
      </p>
    </div>
  );
};

export default EditableTextarea;
