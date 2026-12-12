import { FaApple } from "react-icons/fa";
import { APP_STORE_URL, PLAY_STORE_URL } from "./EditorialHeader";

/* Official multi-color Google Play mark */
const GooglePlayIcon = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 256 283" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path fill="#ea4335" d="M119.553 134.916L1.06 259.061a32.14 32.14 0 0 0 47.062 19.071l133.327-75.934z" />
        <path fill="#fbbc04" d="M239.37 113.814L181.715 80.79l-64.898 56.95l65.162 64.28l57.216-32.67a31.345 31.345 0 0 0 0-55.537z" />
        <path fill="#4285f4" d="M1.06 23.487A30.6 30.6 0 0 0 0 31.61v219.327a32.3 32.3 0 0 0 1.06 8.124l122.555-120.966z" />
        <path fill="#34a853" d="m120.436 141.274l61.278-60.483L48.564 4.503A32.85 32.85 0 0 0 32.051 0C17.644-.028 4.978 9.534 1.06 23.399z" />
    </svg>
);

const StoreBadge = ({
    href,
    icon,
    top,
    bottom,
    sm,
}: {
    href: string;
    icon: React.ReactNode;
    top: string;
    bottom: string;
    sm?: boolean;
}) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2.5 border border-violet-500 bg-white text-neutral-950 hover:border-violet-600 hover:bg-violet-50 dark:bg-transparent dark:text-white dark:hover:bg-violet-500/10 transition-colors ${
            sm ? "px-3 py-1.5" : "px-5 py-2.5"
        }`}
    >
        <span className="shrink-0 flex items-center justify-center">{icon}</span>
        <span className="flex flex-col leading-none text-left">
            <span className={`uppercase tracking-wide opacity-60 ${sm ? "text-[8px]" : "text-[10px]"}`}>{top}</span>
            <span className={`font-semibold ${sm ? "text-xs mt-0.5" : "text-sm mt-1"}`}>{bottom}</span>
        </span>
    </a>
);

export const MobileAppButtons = ({ className = "", sm = false }: { className?: string; sm?: boolean }) => (
    <div className={`flex items-center gap-3 flex-wrap ${className}`}>
        <StoreBadge
            sm={sm}
            href={APP_STORE_URL}
            icon={<FaApple className={`${sm ? "text-[20px]" : "text-[26px]"} text-neutral-950 dark:text-white`} />}
            top="Download on the"
            bottom="App Store"
        />
        <StoreBadge
            sm={sm}
            href={PLAY_STORE_URL}
            icon={<GooglePlayIcon className={sm ? "h-5 w-5" : "h-6 w-6"} />}
            top="Get it on"
            bottom="Google Play"
        />
    </div>
);

export default MobileAppButtons;
