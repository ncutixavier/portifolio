export default function Icon({ name = "arrow-up-right", size = 20, ...props }) {
  const paths = {
    "arrow-up-right": <path d="M7 17 17 7M7 7h10v10" />,
    "arrow-right": <path d="M4 12h16m-6-6 6 6-6 6" />,
    "arrow-down": <path d="M12 4v16m-6-6 6 6 6-6" />,
    "arrow-up": <path d="M12 20V4m-6 6 6-6 6 6" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18m-13 5h2m4 0h2" /></>,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-2 18" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths["arrow-up-right"]}</svg>;
}
