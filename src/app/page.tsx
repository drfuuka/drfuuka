import { Hero } from "./_sections/hero";
import { SelectedWork } from "./_sections/selected-work";
import { Experience } from "./_sections/experience";
import { Practice } from "./_sections/practice";
import { Contact } from "./_sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Practice />
      <Contact />
    </>
  );
}
