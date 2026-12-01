import { forwardRef } from "react";
import TextareaAutosize, {
  type TextareaAutosizeProps,
} from "react-textarea-autosize";

type TextAreaAttr = TextareaAutosizeProps & {
  label: string;
};

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaAttr>(
  ({ id, name, required, label, className, ...props }, ref) => {
    return (
      <div className="flex flex-col">
        <label htmlFor={id} className="text-l">
          {label}
        </label>
        <TextareaAutosize
          className={`bg-gray-800 rounded h-20 my-4 ${className}`}
          id={id}
          name={name}
          required={required}
          ref={ref}
          {...props}
        />
      </div>
    );
  },
);

export default TextArea;
