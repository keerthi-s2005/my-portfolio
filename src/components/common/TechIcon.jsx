// Lightweight, recognizable inline SVG icons for skills and hero tech badges.
// Using explicit colors that maintain contrast in both light and dark modes.

export default function TechIcon({ name, size = 18, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'python':
      return (
        <svg {...props}>
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3 5.9 3 10.1c0 4.2 3.1 4.1 3.1 4.1h1.8v-2s-.1-3.1 3-3.1h5.2s2.9.1 2.9-2.8V4.2S19.4 2 11.9 2zm-2 1.3a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s3.5.4 3.5-3.8c0-4.2-3.1-4.1-3.1-4.1h-1.8v2s.1 3.1-3 3.1H7.9s-2.9-.1-2.9 2.8v2.1S4.6 22 12.1 22zm2-1.3a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
            fill="#F59E0B"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" />
          <path
            d="M10.5 17.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.8v-4.5h1.4v4.4zm3.2.5c.4.6.9 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.6-.4-.8-1.2-1.1l-.4-.2c-1.2-.5-2-1.2-2-2.5 0-1.2.9-2.2 2.4-2.2 1.1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.6 0 1.5-1.2 2.4-2.7 2.4-1.5 0-2.5-.7-3-1.7l1.1-.8z"
            fill="#17132B"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg {...props}>
          <path d="M4 3l1.4 16.2L12 21l6.6-1.8L20 3H4z" fill="#E34F26" />
          <path
            d="M12 19.3l5.3-1.5 1.2-13.2H12v14.7z"
            fill="#EF652A"
          />
          <path
            d="M12 9.4H9.4l-.2-2.1H12V5.3H7.1l.6 6.1H12V9.4zm0 5.3l-2.3-.6-.1-1.6h-2l.3 3.2 4.1 1.1v-2.1zm0-5.3v2h2.4l-.2 2.6-2.2.6v2.1l4-1.1.5-6.2H12zm0-4.1v2h4.7l.2-2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg {...props}>
          <path d="M4 3l1.4 16.2L12 21l6.6-1.8L20 3H4z" fill="#2563EB" />
          <path d="M12 19.3l5.3-1.5 1.2-13.2H12v14.7z" fill="#3B82F6" />
          <path
            d="M12 9.4H9.3l.2 2H12v2H7.6l.5 2.5 3.9 1v-2l-2-.5-.1-1h2.1v2l3.9-1 .6-6.2H12v-2h4.7l.2-2H7.1l.2 2H12v2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'flask':
      return (
        <svg {...props}>
          <path
            d="M9 3h6M10 3v5.4L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.4V3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.2 15.5h9.6l1.1 2a1.3 1.3 0 0 1-1.1 1.9H7.2a1.3 1.3 0 0 1-1.1-1.9l1.1-2z"
            fill="var(--primary-purple)"
            opacity="0.85"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#0EA5E9" strokeWidth="1.8" fill="rgba(14,165,233,0.16)" />
          <path
            d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
            stroke="#0EA5E9"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'sqlite':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" stroke="#0284C7" strokeWidth="1.8" fill="rgba(2,132,199,0.14)" />
          <path d="M4.5 6.5v5.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.5" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M4.5 12v5.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" stroke="#38BDF8" strokeWidth="1.8" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...props}>
          <path
            d="M12 2.5c2.8 3.6 5.2 6.8 5.2 10.6 0 3.2-2.2 5.7-4.7 6.6V21.5h-1v-1.8c-2.5-.9-4.7-3.4-4.7-6.6 0-3.8 2.4-7 5.2-10.6z"
            fill="#16A34A"
          />
          <path d="M12 5.5v13.8" stroke="#BBF7D0" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'restapi':
      return (
        <svg {...props}>
          <path
            d="M7 8l-4 4 4 4M17 8l4 4-4 4M13.5 5l-3 14"
            stroke="#7C3AED"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pandas':
      return (
        <svg {...props}>
          <rect x="6" y="3" width="2.8" height="7" rx="1" fill="#818CF8" />
          <rect x="6" y="12" width="2.8" height="2.8" rx="1" fill="#EC4899" />
          <rect x="6" y="16.5" width="2.8" height="4.5" rx="1" fill="#818CF8" />
          <rect x="11" y="7" width="2.8" height="2.8" rx="1" fill="#F59E0B" />
          <rect x="11" y="11.5" width="2.8" height="7.5" rx="1" fill="#818CF8" />
          <rect x="16" y="3" width="2.8" height="14" rx="1" fill="#38BDF8" />
        </svg>
      );

    case 'numpy':
      return (
        <svg {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#0284C7" opacity="0.16" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M9 15V9l6 6V9" stroke="#0284C7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'scikit':
      return (
        <svg {...props}>
          <circle cx="9" cy="14" r="5" fill="#F59E0B" opacity="0.85" />
          <circle cx="15.5" cy="9.5" r="4.5" fill="#0EA5E9" opacity="0.85" />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'tableau':
      return (
        <svg {...props}>
          <path
            d="M12 3v4M10 5h4M12 17v4M10 19h4M5 10v4M3 12h4M19 10v4M17 12h4M12 8v8M8 12h8"
            stroke="#EA580C"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'excel':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#15803D" />
          <path d="M8 8.5l4.2 7M12.2 8.5L8 15.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 9h3M15 12h3M15 15h3" stroke="#BBF7D0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg {...props}>
          <path
            d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z"
            fill="#EF4444"
          />
          <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9v6.5M12 10.5l3.5 1.5" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'github':
      return (
        <svg {...props}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.34 9.34 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2z"
            fill="currentColor"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...props}>
          <path
            d="M17.6 3L9.7 10.3 5.2 6.8 3.5 7.7v8.6l1.7.9 4.5-3.5L17.6 21l2.9-1.4V4.4L17.6 3zM17.2 16.5L12.3 12l4.9-4.5v9z"
            fill="#0284C7"
          />
        </svg>
      );

    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" stroke="#7C3AED" strokeWidth="1.8" />
        </svg>
      );
  }
}
