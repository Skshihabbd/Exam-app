"use client";

type FormInputProps = {
  className?: string;
  label: string;
  icon: React.ReactNode;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  suffix?: React.ReactNode;
};

export function FormInput({
  className,
  label,
  icon,
  type = "text",
  value,
  onChange,
  error,
  suffix,
}: FormInputProps) {
  return (
    <div className="space-y-1 w-full">
      <label className="text-sm font-medium text-gray-700">{label}</label>

      <div
        className={`flex items-center gap-2 border rounded-xl px-3 py-2 transition-all focus-within:ring-2 ${
          error
            ? "border-red-500 ring-red-100"
            : "border-gray-200 ring-pink-100"
        }`}
      >
        <span className="text-gray-400">{icon}</span>

        <input
          type={type}
          value={value}
          onChange={onChange}
          className={`flex-1 bg-transparent min-w-0 outline-none text-gray-800
           placeholder:text-gray-400 placeholder:truncate ${className}`}
          placeholder={`Enter your ${label.toLowerCase()}`}
        />

        {suffix}
      </div>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
