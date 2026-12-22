import { TimelineNav } from "@/components/layout/timeline-nav";
import { Career } from "./_sections/career";
import { ClientWork } from "./_sections/client-work";
import { Contact } from "./_sections/contact";
import { Films } from "./_sections/films";
import { Finnel } from "./_sections/finnel";
import { Game } from "./_sections/game";
import { Hero } from "./_sections/hero";
import { Studio } from "./_sections/studio";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Films />
        <Studio />
        <Game />
        <Finnel />
        <ClientWork />
        <Career />
        <Contact />
      </main>
      <TimelineNav />
    </>
  );
}
