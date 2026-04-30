interface ButtonProps {
  type?: "button" | "submit";
  children?: React.ReactNode;
  label?: string;
  variant?: "primary" | "outline";
  loading?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  type = "button",
  children,
  label,
  variant = "primary",
  loading = false,
  className,
  onClick,
}) => {
  const baseStyle =
    "rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70";
  const variantStyle =
    variant === "primary"
      ? "bg-orange-600 text-white hover:bg-orange-500"
      : "border border-orange-300 text-orange-700 hover:bg-orange-50";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`${baseStyle} ${variantStyle} ${className ?? ""}`}
    >
      {loading ? "Loading..." : (children ?? label)}
    </button>
  );
};

export default Button;