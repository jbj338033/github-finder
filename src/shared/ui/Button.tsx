import { Spinner } from "./Spinner";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export function Button({ children, onClick, disabled, loading }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="flex items-center justify-center gap-2 rounded-lg bg-[#24292e] px-6 py-2 text-white transition-colors hover:bg-[#3a3f44] disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      {loading ? <Spinner /> : children}
    </button>
  );
}
