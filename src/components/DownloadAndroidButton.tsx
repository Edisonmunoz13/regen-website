import type { CSSProperties, ReactNode } from "react";

export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.regensavings.app";

type Props = {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  onAfterClick?: () => void;
};

export function DownloadAndroidButton({ className, style, children, onAfterClick }: Props) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onAfterClick?.()}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
