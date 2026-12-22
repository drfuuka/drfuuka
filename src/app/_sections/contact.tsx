import { ContactPanel } from "@/components/contact/contact-panel";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="overflow-hidden bg-sun pt-section text-ink">
      <ContactPanel />
      <footer className="bg-ink text-paper">
        <div className="shell flex flex-col gap-4 pb-24 pt-8 text-base md:flex-row md:items-center md:justify-between">
          <p>
            {profile.name}, {profile.location}
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-bold">
            {profile.socials
              .filter(({ label }) => label !== "Email")
              .map(({ label, href }) => (
                <li key={href}>
                  <a className="line-link" href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            <li>
              <a className="line-link" href={profile.cv} download>
                Download CV
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </section>
  );
}
