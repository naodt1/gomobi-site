import type { Metadata } from "next";
import { games, news } from "@/lib/site";
import { CaseEnd, CaseHero, Chapter, Credits, Facts, FullBleed, Picture } from "@/components/case/case";
import { Ascent } from "@/components/case/ascent";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Harbor City case study",
  description:
    "How GoMobi Studio built Harbor City: The Awakening, an open-world superhero game where the street, the clouds and orbit are one continuous climb.",
  openGraph: { images: ["/games/harbor/skyline.webp"] },
};

// Highest first, so the list reads like the sky does.
const altitudes = [
  ["Orbit", "The horizon curves, weather systems cast shadows on the ocean, and sunlight heals you."],
  ["About 8 km", "Thin wisps. The last weather you pass through on the way up."],
  ["2.5 to 4.5 km", "The big cloud formations. Break the sound barrier inside one and it opens around you."],
  ["About 1 km", "Cloud banks drifting on the wind above the city."],
  ["About 600 m", "Your summit home, on a mountain west of the city."],
  ["Street level", "Traffic, crowds, and whatever just fell out of the sky."],
];

const calls = [
  ["Rooftop fire", "Follow the green marker and put yourself between it and the people."],
  ["Someone in the bay", "Pull them out and set them down on dry ground."],
  ["Overturned car", "Lift the wreck, then lower it gently."],
  ["Runaway bus", "Fly alongside and hold on until it stops."],
  ["Failed parachute", "Catch the skydiver in mid-air. If you miss, there is still the bay."],
];

const suits = [
  ["Guardian", "+5% melee damage"],
  ["Ironclad", "6% less damage taken"],
  ["Nightshade", "+6% heat vision damage"],
  ["Sentinel", "+6% super clap range"],
];

export default function HarborCity() {
  return (
    <div className="case-harbor">
      <CaseHero
        game={games.harbor}
        subtitle="Part 1: The Awakening"
        intro="The sky is falling on Harbor City, and you’re the only one who can catch it. An open-world superhero game about flying, fighting and being the one people look up for."
        video="/games/harbor/flight.mp4"
        poster="/games/harbor/flight.webp"
        position="50% 65%"
      />
      <main>
        <Facts
          facts={[
            ["Released", "29 November 2026"],
            ["Platforms", "Windows and Mac"],
            ["Genre", "Action, adventure"],
            ["Price", "Free"],
            ["Players", "Single player"],
            ["Controls", "Keyboard and mouse"],
            ["Engine", "Godot 4.7"],
            ["Download", "362 MB Windows, 486 MB Mac"],
          ]}
        />

        <Chapter title="The idea: flight comes first">
          <p>
            Most of what makes a superhero is how it feels to leave the ground. If flying over
            an empty street isn’t fun, nothing you put on top of it will be.
          </p>
          <p>
            So up is always an option. The street, the clouds and orbit are one continuous climb, and you can turn
            round and dive back down from any point on it. The sky is built in layers, and each one tells you how high
            you have come.
          </p>
        </Chapter>

        <Ascent />

        <div className="gutter pt-10 md:pt-14">
          <table className="case-table">
            <caption className="sr-only">What you find at each height, from orbit down to the street</caption>
            <tbody>
              {altitudes.map(([height, text]) => (
                <tr key={height}>
                  <th scope="row">{height}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Chapter
          title="Coming down is half the fun"
          aside={
            <Picture
              src="/games/harbor/reentry.webp"
              alt="The hero burns through the atmosphere in a trail of flame above the planet"
              caption="Dive back fast enough and you burn through the atmosphere, then land like a meteor."
            />
          }
        >
          <p>
            Speed has weight. Brake hard and the camera carries on past you, then settles back. Stop from supersonic and
            you throw out a burst of vapour. Skim the bay and you leave a foaming wake that follows your turns.
          </p>
          <p>
            Fly low and supersonic through downtown and the shock wave blows out the windows you pass. Nothing
            stops you from doing it.
          </p>
        </Chapter>

        <div className="gutter grid gap-6 pb-10 md:grid-cols-2 md:gap-8">
          <Picture
            src="/games/harbor/skimming.webp"
            alt="The hero skims the bay at dusk, leaving a wake of white spray"
            caption="A low supersonic pass raises twin crests and a wall of spray."
          />
          <Picture
            src="/games/harbor/takeoff.webp"
            alt="The hero launches above the skyline with both fists raised"
            caption="Hold to draw the air in and split the ground, then let go."
          />
        </div>

        <Chapter
          title="Power you can see in the pavement"
          aside={
            <Picture
              src="/games/harbor/heat-vision.webp"
              alt="The hero's eyes glow red on a city street at sunset"
              caption="Heat vision takes a moment to charge. After that you steer it."
            />
          }
        >
          <p>
            A charged take-off cracks the street beneath you. Those cracks aren’t a decal. They are cut into the
            pavement, you can stand in them, and the street heals after about 50 seconds.
          </p>
          <p>
            Punch, kick and throw aliens through the air. Dive-slam from the sky. Wind up a super clap and flatten a
            whole pack at once. Pick up a car, if there’s one nearby, and there always is.
          </p>
        </Chapter>

        <FullBleed src="/games/harbor/varkos.webp" alt="Commander Varkos fires a purple beam across a city street at the hero">
          <h2 className="case-h2 max-w-[17ch]">They came looking for something</h2>
          <p className="mt-5 max-w-[62ch] text-xl leading-relaxed">
            The Veyr arrive inside meteorites: snarling packs, horned chiefs, demons and giants. Four missions follow
            them from the first impact to their commander, Varkos, who leaps across the city, hurls cars and taunts you
            while he does it. He never fights the same way twice.
          </p>
        </FullBleed>

        <Chapter
          title="A city that calls for help"
          aside={
            <Picture
              src="/games/harbor/explosion.webp"
              alt="The hero stands in an empty downtown street as something explodes at the far end"
            />
          }
        >
          <p>
            Between the fighting, Harbor Dispatch calls you
            to emergencies around the city. Bystanders scatter around them, and wave when you get it right.
          </p>
          <table className="case-table !mt-10">
            <caption className="sr-only">The five kinds of Harbor Dispatch call</caption>
            <tbody>
              {calls.map(([name, text]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Chapter>

        <Chapter
          title="A home, and a reason to change clothes"
          aside={
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6">
              {suits.map(([name, bonus]) => (
                <div key={name} className="border-t-4 border-ice pt-4">
                  <dt className="case-h3">{name}</dt>
                  <dd className="mt-1 text-lg">{bonus}</dd>
                </div>
              ))}
            </dl>
          }
        >
          <p>
            On a mountain west of the city there is a house with a landing deck and a round skylight you can drop
            through. Its assistant greets you differently depending on the time of day.
          </p>
          <p>
            Inside are a bed to heal and save, a surveillance console, and an armory. Each suit does something
            different, and only the one you’re wearing counts.
          </p>
        </Chapter>

        <section className="py-14 md:py-20">
          <div className="gutter grid gap-6 md:grid-cols-[3fr_2fr] md:gap-8">
            <Picture
              src="/games/harbor/farmland.webp"
              alt="The hero stands on a hillside above patchwork fields at sunset"
              ratio="aspect-[16/10]"
            />
            <Picture
              src="/games/harbor/night-fires.webp"
              alt="The hero stands in front of burning wreckage on a street at night"
              ratio="aspect-[16/10] md:aspect-auto md:h-full"
            />
          </div>
          <div className="gutter mt-10">
            <h2 className="case-h2 max-w-[18ch]">Then the whole world opens up</h2>
            <div className="case-copy mt-6">
              <p>
                Finish Part One and the edge of the map is gone. Islands, coasts, forests and mountains stream in as you
                fly, with generated towns and villages that have their own names. They stay in the same place, so you can
                find them again.
              </p>
              <p>
                A world that big breaks things. Far from home, towns and land used to shake, because the numbers behind
                their positions had grown too large. So we turned it round: the world now moves with you, and everything
                stays steady however far you go. Zoom out far enough and the map becomes a globe, with your route drawn
                around it.
              </p>
            </div>
          </div>
        </section>

        <Chapter
          title="Built in the open"
          aside={
            <Picture
              src="/games/harbor/rooftop.webp"
              alt="The hero looks out over the bay from a cracked rooftop at sunset"
            />
          }
        >
          <p>
            Harbor City went out early and has grown with the people playing it. Saves carry over from one version to
            the next, and every update comes with a devlog.
          </p>
          <ol className="case-rule !mt-10 border-t">
            {news
              .filter((item) => item.href.includes("harbor-city"))
              .map((item) => (
                <li key={item.href} className="case-rule border-b">
                  <a href={item.href} className="news-link">
                    <time dateTime={item.date} className="text-base text-ice">
                      {item.label}
                    </time>
                    <span className="mt-1 block text-2xl font-bold leading-snug">{item.title}</span>
                  </a>
                </li>
              ))}
            <li className="case-rule border-b py-5">
              <time dateTime="2026-11-29" className="text-base text-ice">
                29 November 2026
              </time>
              <span className="mt-1 block text-2xl font-bold leading-snug">Harbor City is released on itch.io</span>
            </li>
          </ol>
        </Chapter>

        <Credits>
          <p>Made by GoMobi Studio with Godot Engine.</p>
          <p>
            Art by Quaternius (CC0) and licensed models from Sketchfab. Characters and animations from Mixamo. Voices
            generated with ElevenLabs. Music by Fesliyan Studios. Sounds from freesound.org contributors.
          </p>
          <p>Full credits are in CREDITS.txt inside the download.</p>
        </Credits>
      </main>
      <CaseEnd game={games.harbor} next={games.savannah} invite="Go and be the hero" />
      <SiteFooter />
    </div>
  );
}
