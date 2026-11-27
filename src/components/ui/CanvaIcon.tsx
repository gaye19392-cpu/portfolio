import type { IconBaseProps } from 'react-icons';

/**
 * Logo Canva (absent de react-icons) — copie de src/assets/icons/canva.svg
 * exposée au même format que les icônes react-icons.
 */
export function CanvaIcon({ size, style, className, ...rest }: IconBaseProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={style} className={className} {...rest}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        d="M15.6 15.1c-.9 1-2.2 1.7-3.6 1.7-2.4 0-4-1.9-4-4.4 0-3.1 2.4-5.6 5-5.6 1.3 0 2.2.6 2.2 1.5 0 .7-.5 1.2-1.1 1.2-.5 0-.6-.4-.6-.8 0-.5-.2-.9-.8-.9-1.4 0-2.9 2.1-2.9 4.4 0 1.6.9 2.9 2.4 2.9 1.2 0 2.2-.6 3-1.5.1-.1.4-.1.4.1 0 .4-.1.8 0 1.4z"
        fill="#fff"
      />
    </svg>
  );
}
