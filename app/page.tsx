import { films } from "@/components/home/films";
import { roomProjects } from "@/components/home/projects";
import { LoftPicture } from "@/components/loft/loft-picture";
import { Films } from "@/components/night/films";
import { Hero } from "@/components/night/hero";
import { Horizon } from "@/components/night/horizon";
import { Letter } from "@/components/night/letter";
import { Services } from "@/components/night/services";
import { Shore } from "@/components/night/shore";
import { NightStage } from "@/components/night/stage";
import { Works } from "@/components/night/works";

const rooms = roomProjects.map((p) => p.id);
const reel = films.map((f) => f.id);

// One night at one place: dusk outside (19.10), in the studio (21.40), a film
// on the building (00.20), first light on its side (06.50), morning (08.15).
export default function Home(): React.ReactElement {
  return (
    <>
      <NightStage
          rooms={rooms}
          films={reel}
          picture={
            <LoftPicture
              name="giris"
              first
              alt="Akşamüstü durgun denizde duran, V biçiminde beton bir çatı katı. İçinde ışık yanıyor, arkasında Beydağları."
            />
          }
        >
          <main>
          <Hero />
          <div aria-hidden="true" className="loft-flight-way" />
          <Works />
          <div aria-hidden="true" className="h-[40svh]" />
          <Films />
          <div aria-hidden="true" className="h-[60svh]" />
          <Services />
          <div aria-hidden="true" className="h-[60svh]" />
          <Letter />
          </main>
          <Shore />
        </NightStage>
      <Horizon />
    </>
  );
}
