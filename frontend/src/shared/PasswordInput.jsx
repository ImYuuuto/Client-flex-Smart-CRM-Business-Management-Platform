import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({ className = "", disabled, id, ...props }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative w-full">
      <input
        {...props}
        id={id}
        type={visible ? "text" : "password"}
        disabled={disabled}
        className={`${className} pr-11 [&::-ms-reveal]:hidden`}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-controls={id}
        onClick={() => setVisible((previous) => !previous)}
        className="absolute inset-y-0 right-0 flex items-center rounded-r-lg px-3 text-slate-500 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Icon size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
