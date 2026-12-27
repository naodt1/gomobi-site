import type { Metadata } from "next";
import Image from "next/image";
import { games } from "@/lib/site";
import { CaseEnd, CaseHero, Chapter, Credits, Facts, FullBleed, Picture } from "@/components/case/case";
import { SiteFooter } from "@/components/site-footer";
import { Trailer } from "@/components/trailer";
import { PawDiagram } from "@/components/case/paw-diagram";

export const metadata: Metadata = {
  title: "Savannah Survival case study",
  description:
    "How GoMobi Studio built Savannah Survival, a lion simulator about one whole life: hunting, family, 965 animals and a land that lives without you.",
  openGraph: { images: ["/games/savannah/cover.webp"] },
};

const ages = [
  { age: "3", image: "dawn", title: "Alone", text: "No pride and no land. You learn to hunt." },
  { age: "5 to 9", image: "fight", title: "In his prime", text: "The years to win a pride, raise cubs and take land." },
  { age: "After 9", image: "cover", title: "Slowing down", text: "He greys and loses speed. Sons fight beside him." },
  { age: "13 to 15", image: "roar", title: "The last roar", text: "He dies of old age, and you go on as one of his cubs." },
];

const animals = [
  ["Wildebeest", "Outrun a lion over distance. You need surprise, or a partner."],
  ["Buffalo", "Slower, but they charge, and the herd comes back for its own."],
  ["Impala", "The fastest, leaping as they flee, for very little meat."],
  ["Elephants", "Gather round their calves. They warn you once, with a rush that stops short, then charge for real."],
  ["Rhinos", "Nearly blind. Creep past at a few metres and you are fine. Run, and they hear you."],
  ["Hyenas", "Come to your kills, grow bolder with time, and hunt cubs that are left alone."],
  ["Leopard", "Spends the day on a bough, hunts at night, and runs up its tree when lions come."],
  ["Cheetahs", "Sprint an impala down, then give up the kill to a lion or to hyenas."],
  ["Crocodiles", "Bask on the bank, slide in when you come near, and bite whoever wades."],
  ["Guineafowl", "Burst out of the long grass at your feet and warn every herd nearby."],
];

export default function SavannahSurvival() {
  return (
    <div className="case-savannah">
      <CaseHero
        game={games.savannah}
        subtitle="Rise of the Pride"
        intro="You are three years old and on your own, somewhere in Kenya. Savannah Survival is a realistic lion simulator about one whole life, from the first hunt to the last roar."
        video="/games/savannah/roar.mp4"
        poster="/games/savannah/roar.webp"
        position="60% 50%"
      />
      <main>
        <Facts
          facts={[
            ["Released", "25 December 2026"],
            ["Platforms", "Windows 10 and 11, Mac with Apple chip"],
            ["Genre", "Simulation, survival"],
            ["Price", "Free"],
            ["Players", "Single player"],
            ["Controls", "Keyboard and mouse, or gamepad"],
            ["Engine", "Godot 4.7"],
            ["Download", "168 MB Windows, 209 MB Mac"],
          ]}
        />

        <Chapter title="The idea: a life that runs out">
          <p>
            We didn’t want a game where you play as a lion. We wanted one where you live as one, and that meant he
            had to get old.
          </p>
          <p>
            One year of a lion’s life passes in three days of the game. He is at his best from five to nine, then
            he slows and greys. So every choice has a cost. Do you spend his strong years taking land, or raising the
            cubs who will hold it after him?
          </p>
        </Chapter>

        <ol className="life" tabIndex={0} aria-label="A lion’s life by age">
          {ages.map((stage) => (
            <li key={stage.age} className="life-moment">
              <div className="relative aspect-[12/5] overflow-hidden rounded-xl">
                <Image
                  src={`/games/savannah/${stage.image}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 88vw, 60vw"
                  className="object-cover"
                />
              </div>
              <p className="case-h2 mt-5">{stage.age}</p>
              <h3 className="mt-2 text-xl font-bold">{stage.title}</h3>
              <p className="mt-1 max-w-[44ch] text-lg">{stage.text}</p>
            </li>
          ))}
        </ol>

        <Chapter
          title="No quest log, only instinct"
          aside={
            <Trailer
              youtubeId={games.savannah.youtubeId}
              title="Savannah Survival official trailer"
              poster="/games/savannah/portrait.webp"
            />
          }
        >
          <p>
            There is a goal if you want one. Start with nothing, win a pride, and take land after land until every hill
            hears your roar.
          </p>
          <p>
            Or do none of that. The game suggests what a lion would do, but it never makes you. You can spend a life
            following the safari cars, or watching the river.
          </p>
        </Chapter>

        <FullBleed src="/games/savannah/hunt.webp" alt="The lion sprints through long grass beside a herd of fleeing wildebeest">
          <h2 className="case-h2 max-w-[16ch]">Hunting is patience, then ten seconds</h2>
          <p className="mt-5 max-w-[60ch] text-xl leading-relaxed">
            Wildebeest will outrun you over distance, so the hunt is won before you run. Stay low, use the tall grass,
            come from behind and get within about 15 metres. Then sprint, pounce and hang on.
          </p>
        </FullBleed>

        <Chapter
          title="Hunting together changes everything"
          aside={
            <Picture
              src="/games/savannah/cubs.webp"
              alt="A young lioness looks towards the camera while others move behind her in evening light"
              ratio="aspect-[12/7]"
              position="60% 50%"
            />
          }
        >
          <p>
            Win a lioness and you can hunt as a pair. Look towards a herd and ask for her help. She circles round it,
            crouches and waits while you stalk in from your side. When the herd bolts, she charges.
          </p>
          <p>She can’t hold a buffalo alone. If she catches one, run in and help her.</p>
        </Chapter>

        <Chapter
          title="Every animal has its own mind"
          aside={
            <div className="space-y-8">
              <Picture
                src="/games/savannah/elephant.webp"
                alt="An elephant spreads its ears and warns a lion off"
                ratio="aspect-[12/7]"
                caption="This is the warning. The next one is not."
              />
              <Picture
                src="/games/savannah/night.webp"
                alt="Two cubs stand alone at night as hyenas gather in the distance"
                ratio="aspect-[12/7]"
                caption="A cub with no grown lion nearby can be chased and killed. Rush in, or roar."
              />
            </div>
          }
        >
          <p>
            965 animals in 111 herds share the land with you. They wander, drink, graze, hunt each other and react to
            you in their own way. You learn them the way a lion would: by getting it wrong once.
          </p>
          <table className="case-table !mt-10">
            <caption className="sr-only">How the animals of Savannah Survival behave</caption>
            <tbody>
              {animals.map(([name, habit]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{habit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Chapter>

        <Chapter title="A body instead of a dashboard" aside={<PawDiagram />}>
          <p>
            We didn’t want bars all over the savannah. Everything you need to know about the lion’s body sits
            in one paw print in the corner of the screen.
          </p>
          <p>
            How long he lasts follows real lions. A full belly keeps him going for about five days and he starves after
            about 14. Without water he has about four.
          </p>
        </Chapter>

        <FullBleed src="/games/savannah/pride.webp" alt="A lion rests with his lioness and three cubs on red earth at sunset">
          <h2 className="case-h2 max-w-[16ch]">Build a family worth defending</h2>
          <p className="mt-5 max-w-[60ch] text-xl leading-relaxed">
            Choose your lion from four natural types and set his build, mane and scars. His cubs inherit his looks. Sons
            stay to fight beside you, and daughters settle on land you hold.
          </p>
        </FullBleed>

        <Chapter
          title="A land with a city on its edge"
          aside={
            <Picture
              src="/games/savannah/skyline.webp"
              alt="A lion walks a track at sunset with a city skyline on the horizon"
              caption="The skyline only comes into view when you get close to the northern fence."
            />
          }
        >
          <p>
            A long fence runs along the north, with a city behind it. In the middle lies the park: a river, a dam,
            forest and rocky hills. In the south there is no fence at all, only wild plains across the river.
          </p>
          <p>
            Eight prides hold the park and three more live in the country beyond. The map starts empty and fills in as
            you walk, with 21 places to find.
          </p>
          <p>
            The place is inspired by Nairobi National Park in Kenya. The game is not connected with the park or its
            keepers.
          </p>
        </Chapter>

        <section className="py-14 md:py-20">
          <div className="gutter grid gap-6 md:grid-cols-2 md:gap-8">
            <Picture
              src="/games/savannah/dance.webp"
              alt="Men in red shuka jump high in a dance under a blue sky"
              ratio="aspect-[12/7]"
            />
            <Picture
              src="/games/savannah/safari.webp"
              alt="A green safari car drives through long grass with a lion behind it"
              ratio="aspect-[12/7]"
            />
          </div>
          <div className="gutter mt-10">
            <h2 className="case-h2 max-w-[18ch]">People who live here too</h2>
            <div className="case-copy mt-6">
              <p>
                A Maasai homestead keeps its cattle in the far south. It greets the morning, worries about rain, cheers
                the dancers and tells stories by the fire. It falls silent when a lion roars in the dark.
              </p>
              <p>
                Safari cars follow the tracks and stop for pictures. Visitors and guides whisper about what you are
                doing right now. Come for them and they shout, run or reverse away. More than eighty spoken lines, in
                Swahili, Maa and English, make sure the people are never just scenery.
              </p>
            </div>
          </div>
        </section>

        <Chapter
          title="How he moves"
          aside={
            <Picture
              src="/games/savannah/shake.webp"
              alt="A lion shakes water from his mane beside a river"
              ratio="aspect-[12/7]"
              caption="Fur and mane get wet, and he shakes himself dry on the bank."
            />
          }
        >
          <p>
            The lion’s movement is built in code rather than played back from recordings. Walk, trot and gallop
            each have their own footfall pattern, so his steps match his speed and the ground under him.
          </p>
          <p>
            Coat, fur, mane and eyes each have their own shader. Manes are soft, layered and right for every type and
            age. The land gets the same care: water that mirrors and ripples, clay that cracks in the dry season, and
            mud that keeps hoof prints.
          </p>
        </Chapter>

        <FullBleed src="/games/savannah/drone.webp" alt="A river and scattered trees seen from high above the plains">
          <h2 className="case-h2 max-w-[16ch]">And a drone, for when you want to just look</h2>
          <p className="mt-5 max-w-[60ch] text-xl leading-relaxed">
            Press P and it lifts off. Fly high over the plains or low among the herds. Your lion rests in safety until
            you are back.
          </p>
        </FullBleed>

        <Credits>
          <p>Made by GoMobi Studio with Godot Engine.</p>
          <p>
            Animals: &ldquo;Ultimate Animal Pack&rdquo; by WildMesh 3D, CC BY-NC 4.0, rigged, re-posed and partly
            repainted, with mane and fur added. Night ambience by NS21acs, CC BY-NC 3.0. Leopard sound by drobiumdesign,
            CC BY 3.0, repeated and filtered. Visitors from the Microsoft Rocketbox library, MIT licence. Music and
            other sounds by artists on Pixabay and Freesound. Voices and some effects made with ElevenLabs.
          </p>
          <p>Every artist is named in CREDITS.txt inside the download.</p>
        </Credits>
      </main>
      <CaseEnd game={games.savannah} next={games.harbor} invite="Go and be the lion" />
      <SiteFooter />
    </div>
  );
}
