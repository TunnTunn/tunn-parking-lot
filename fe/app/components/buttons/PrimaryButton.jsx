export default function PrimaryButton({
    children,
    type = "button",
    disabled = false,
    fullWidth = false,
    onClick,
    className = "",
}) {
    const baseClasses =
        "inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200";
    const widthClass = fullWidth ? "w-full" : "";

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseClasses} ${widthClass} ${className}`}
        >
            {children}
        </button>
    );
}
