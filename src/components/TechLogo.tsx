export function TechLogo({ id }: { id: string }) {
  const cls = 'w-6 h-6 shrink-0';

  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 3.5L22 20.5H2L12 3.5Z" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls} aria-hidden="true">
          <path d="M13 3L5 14h7l-1 7 8-11h-7l1-7Z" strokeLinejoin="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 10h6M10 10v7M14.5 16.2c.6.5 1.3.8 2.1.8 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.1-1.6-1.5l-.6-.2c-.8-.3-1.4-.7-1.4-1.6 0-.9.8-1.6 1.9-1.6.7 0 1.3.2 1.8.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 10v5.2c0 1.1-.6 1.8-1.7 1.8-.6 0-1.1-.2-1.5-.6M14 16.2c.6.5 1.3.8 2.1.8 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.1-1.6-1.5l-.6-.2c-.8-.3-1.4-.7-1.4-1.6 0-.9.8-1.6 1.9-1.6.7 0 1.3.2 1.8.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" strokeLinejoin="round" />
          <path d="M9.5 15V9l5 6V9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'electron':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(45 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-45 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <path d="M6.5 10.5C7.6 7.5 9.6 6.5 12 6.5c3.5 0 4 2.6 5.8 3 1.2.3 2.2-.2 3-1.2-1.1 3-3.1 4-5.5 4-3.5 0-4-2.6-5.8-3-1.2-.3-2.2.2-3 1.2ZM3.2 16.5C4.3 13.5 6.3 12.5 8.7 12.5c3.5 0 4 2.6 5.8 3 1.2.3 2.2-.2 3-1.2-1.1 3-3.1 4-5.5 4-3.5 0-4-2.6-5.8-3-1.2-.3-2.2.2-3 1.2Z" strokeLinejoin="round" />
        </svg>
      );
    case 'discord-api':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls} aria-hidden="true">
          <path d="M8.5 7.5a9.5 9.5 0 0 1 7 0l1.5 2a12 12 0 0 1 1 7.5c-1.5 1.1-3.2 1.7-4.5 1.9l-.8-1.4m-5.4 0l-.8 1.4c-1.3-.2-3-.8-4.5-1.9a12 12 0 0 1 1-7.5l1.5-2Z" strokeLinejoin="round" />
          <circle cx="9.2" cy="12.5" r="1.1" fill="currentColor" />
          <circle cx="14.8" cy="12.5" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M14.8 9.2A4 4 0 1 0 14.8 14.8" strokeLinecap="round" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    default: // gemini
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls} aria-hidden="true">
          <path d="M12 3C12 8.2 15.8 12 21 12C15.8 12 12 15.8 12 21C12 15.8 8.2 12 3 12C8.2 12 12 8.2 12 3Z" strokeLinejoin="round" />
        </svg>
      );
  }
}
