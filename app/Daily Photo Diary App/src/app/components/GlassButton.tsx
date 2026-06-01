import React from 'react';

interface GlassButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
  onClick?: () => void;
  className?: string;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  variant = 'primary',
  children,
  icon,
  iconPosition = 'left',
  isLoading = false,
  onClick,
  className = '',
}) => {
  const baseStyles = `
    relative
    px-6
    py-3
    rounded-xl
    font-medium
    transition-all
    duration-200
    active:scale-[0.98]
    disabled:opacity-50
    disabled:cursor-not-allowed
    flex
    items-center
    justify-center
    gap-2
    overflow-hidden
  `;

  const primaryStyles = `
    bg-gradient-to-r
    from-orange-500
    to-orange-600
    text-white
    shadow-lg
    shadow-orange-500/30
    hover:shadow-xl
    hover:shadow-orange-500/40
    hover:from-orange-600
    hover:to-orange-700
  `;

  const secondaryStyles = `
    bg-white/10
    backdrop-blur-md
    border
    border-white/20
    text-white
    hover:bg-white/15
    hover:border-white/30
    shadow-lg
  `;

  const variantStyles = variant === 'primary' ? primaryStyles : secondaryStyles;

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {isLoading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}

      {!isLoading && icon && iconPosition === 'left' && (
        <span className="flex-shrink-0">{icon}</span>
      )}

      <span>{children}</span>

      {!isLoading && icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </button>
  );
};
