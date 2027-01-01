export const LightTheme = () => (
  <svg
    width="228"
    height="120"
    viewBox="0 0 228 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 0H228V120H0V0Z" fill="white" />
    <rect x="29" y="54" width="144" height="53" rx="2" fill="#F6F8FA" />
    <rect x="184" y="54" width="32" height="36" rx="2" fill="#F6F8FA" />
    <rect opacity="0.3" x="29" y="59" width="144" height="12" fill="#34D058" />
    <path opacity="0.6" d="M0 0H228V24H0V0Z" fill="#F6F8FA" />
    <rect x="13" y="9" width="32" height="6" rx="3" fill="#D1D5DA" />
    <rect x="29" y="36" width="48" height="6" rx="3" fill="#D1D5DA" />
    <rect x="34" y="62" width="64" height="6" rx="3" fill="#34D058" />
    <rect x="210" y="36" width="6" height="6" rx="1" fill="#D73A49" />
    <rect x="202" y="36" width="6" height="6" rx="1" fill="#34D058" />
    <rect x="53" y="9" width="32" height="6" rx="3" fill="#D1D5DA" />
    <rect x="93" y="9" width="32" height="6" rx="3" fill="#D1D5DA" />
  </svg>
);

export const DarkTheme = () => (
  <svg
    width="228"
    height="120"
    viewBox="0 0 228 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 0H228V120H0V0Z" fill="#161B22" />
    <rect x="29" y="54" width="144" height="53" rx="2" fill="#30363D" />
    <rect x="184" y="54" width="32" height="36" rx="2" fill="#30363D" />
    <rect opacity="0.3" x="29" y="59" width="144" height="12" fill="#2EA043" />
    <path opacity="0.6" d="M0 0H228V23H0V0Z" fill="#484F58" />
    <rect x="13" y="9" width="32" height="6" rx="3" fill="#8B949E" />
    <rect x="29" y="36" width="48" height="6" rx="3" fill="#6E7681" />
    <rect x="34" y="62" width="64" height="6" rx="3" fill="#3FB950" />
    <rect x="210" y="36" width="6" height="6" rx="1" fill="#DA3633" />
    <rect x="202" y="36" width="6" height="6" rx="1" fill="#3FB950" />
    <rect x="53" y="9" width="32" height="6" rx="3" fill="#8B949E" />
    <rect x="93" y="9" width="32" height="6" rx="3" fill="#8B949E" />
  </svg>
);

export const DarkDimmedTheme = () => (
  <svg
    width="228"
    height="120"
    viewBox="0 0 228 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 0H228V120H0V0Z" fill="#21262D" />
    <rect opacity="0.8" x="29" y="54" width="144" height="53" rx="2" fill="#30363D" />
    <rect opacity="0.8" x="184" y="54" width="32" height="36" rx="2" fill="#30363D" />
    <rect opacity="0.3" x="29" y="59" width="144" height="12" fill="#2EA043" />
    <path d="M0 0H228V23H0V0Z" fill="#30363D" />
    <rect x="13" y="9" width="32" height="6" rx="3" fill="#484F58" />
    <rect x="29" y="36" width="48" height="6" rx="3" fill="#30363D" />
    <rect x="34" y="62" width="64" height="6" rx="3" fill="#3FB950" />
    <rect x="210" y="36" width="6" height="6" rx="1" fill="#DA3633" />
    <rect x="202" y="36" width="6" height="6" rx="1" fill="#3FB950" />
    <rect x="53" y="9" width="32" height="6" rx="3" fill="#484F58" />
    <rect x="93" y="9" width="32" height="6" rx="3" fill="#484F58" />
  </svg>
);

export const MicrosoftSvg = ({ size = '24' }: { size?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    viewBox="0 0 512 512"
    width={size}
    height={size}
  >
    <path fill="#4CAF50" d="M272,240h240V16c0-8.832-7.168-16-16-16H272V240z" />
    <path fill="#F44336" d="M240,240V0H16C7.168,0,0,7.168,0,16v224H240z" />
    <path fill="#2196F3" d="M240,272H0v224c0,8.832,7.168,16,16,16h224V272z" />
    <path fill="#FFC107" d="M272,272v240h224c8.832,0,16-7.168,16-16V272H272z" />
  </svg>
);
