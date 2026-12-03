import { SectionTitle } from "./Publications";

const reviewerVenues = [
  "CHI 2025 Late-Breaking Work, CHI 2026 Papers, CHI 2026 Posters, CHI 2027 Papers (Special Recognitions x 1)",
  "ISS 2026 Papers",
  "IUI 2026 Posters, IUI 2027 Posters",
  "DIS 2026 Papers",
  "IMWUT 2026 Papers",
  "CUI 2026 Papers",
];

const Services = () => {
  return (
    <section id="services" className="mx-auto max-w-3xl px-5 py-10">
      <SectionTitle emoji="📋">Services</SectionTitle>

      <div className="pixel-card mt-6">
        <p className="font-semibold text-foreground/90">Reviewer for:</p>
        <ul className="mt-3 space-y-2">
          {reviewerVenues.map((venue) => (
            <li key={venue} className="flex gap-2 text-sm leading-snug text-foreground/85">
              <span className="text-primary-ink" aria-hidden>
                –
              </span>
              <span>{venue}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
