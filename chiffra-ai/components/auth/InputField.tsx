// components/auth/InputField.tsx
"use client";

import { LucideIcon } from "lucide-react";

interface InputFieldProps {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  Icon?: LucideIcon;
  value?: string;
  onChange?: (value: string) => void;
}

export default function InputField({
  label,
  id,
  type,
  placeholder,
  Icon,
  value = "",
  onChange,
}: InputFieldProps) {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-2 block pl-2 text-xs font-semibold text-gray-300 md:text-sm"
      >
        {label}
      </label>

      <div className="relative flex w-full items-center">
        {Icon && (
          <div className="pointer-events-none absolute left-5 z-10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-[#A855F7]" />
          </div>
        )}

        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          autoComplete={id === "email" ? "email" : "current-password"}
          className={`
            h-[52px]
            w-full
            rounded-full
            border
            border-purple-500/30
            bg-[#17103C]
            text-sm
            text-white
            outline-none
            transition-all
            duration-200
            placeholder:text-gray-500
            focus:border-[#A855F7]
            focus:ring-1
            focus:ring-[#A855F7]
            ${Icon ? "!pl-14" : "!pl-6"}
            !pr-12
          `}
        />
      </div>
    </div>
  );
}