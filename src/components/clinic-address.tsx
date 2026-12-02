import { clinic } from "@/lib/content";

export function ClinicAddress({
  className,
  stacked = true,
}: {
  className?: string;
  stacked?: boolean;
}) {
  return (
    <a href={clinic.maps} className={className} target="_blank" rel="noreferrer">
      {stacked ? (
        <>
          <span>{clinic.street}</span>
          <span>{clinic.cityLine}</span>
        </>
      ) : (
        clinic.address
      )}
    </a>
  );
}
