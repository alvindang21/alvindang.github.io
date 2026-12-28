const paths = {
  card: (
    <>
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" />
      <path d="M1.5 6.7H14.5M4 10H6.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5V8L10.4 9.5" />
    </>
  ),
  chart: <path d="M1.5 12L6 7.5L9 10L14.5 4M10.5 4H14.5V8" />,
  bag: (
    <path d="M3 5.5H13L14 14.5H2ZM5.5 7.5V4.5C5.5 .7 10.5 .7 10.5 4.5V7.5" />
  ),
  envelope: (
    <>
      <rect x="1.5" y="3.5" width="13" height="9.5" rx="1.5" />
      <path d="M2 4.5L8 9L14 4.5" />
    </>
  ),
  phone: (
    <>
      <rect x="3.7" y="1" width="8.6" height="14" rx="1.5" />
      <path d="M3.7 8H12.3M6.3 10.4V10.5M9.7 10.4V10.5M6.3 12.6V12.7M9.7 12.6V12.7" />
    </>
  ),
  games: (
    <>
      <rect x="1" y="4" width="14" height="8.5" rx="4" />
      <path d="M5 6.7V9.7M3.5 8.2H6.5M10.5 9.2V9.3M12 7.2V7.3" />
    </>
  ),
  clothes: (
    <path d="M5.5 2.5L1 5.5L2.7 8.5L4.5 7.5V14H11.5V7.5L13.3 8.5L15 5.5L10.5 2.5Q8 5 5.5 2.5Z" />
  ),
  coffee: (
    <path d="M2 5.5H11.5V10C11.5 12.5 10 13.5 6.7 13.5S2 12.5 2 10ZM11.5 6.5C14.5 6.5 14.5 10 11.5 10M5 3V1.5M8.5 3V1.5" />
  ),
  cooking: (
    <path d="M3 7H13V11.5C13 12.8 12.3 13.5 11 13.5H5C3.7 13.5 3 12.8 3 11.5ZM1 8.5H3M13 8.5H15M2.5 5H13.5M8 5V3.5" />
  ),
  basketball: (
    <>
      <circle cx="8" cy="8" r="6.7" />
      <path d="M1.3 8H14.7M8 1.3V14.7M3.3 3.3C6 6 6 10 3.3 12.7M12.7 3.3C10 6 10 10 12.7 12.7" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export function Icon({
  name,
  large = false,
}: {
  name: IconName;
  large?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={large ? 1 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={large ? "mt-0.5 size-6" : "mt-[7px] size-3.5"}
    >
      {paths[name]}
    </svg>
  );
}
