import Image from "next/image";
import Link from "next/link";
import { games, news, site } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PlayerSelect } from "@/components/home/player-select";

const worlds = [
  { src: "/games/savannah/roar.webp", alt: "A lion in Savannah Survival", href: games.savannah.href },
  { src: "/games/harbor/clouds.webp", alt: "The hero of Harbor City flying through clouds", href: games.harbor.href },
  { src: "/games/savannah/dance.webp", alt: "Dancers jumping in Savannah Survival", href: games.savannah.href },
  { src: "/games/harbor/reentry.webp", alt: "A fiery re-entry above the planet in Harbor City", href: games.harbor.href },
  { src: "/games/savannah/cubs.webp", alt: "A young lioness in Savannah Survival", href: games.savannah.href },
];

export default function Home() {
  return (
    <>
      <div className="intro bg-blue text-cream">
        <SiteHeader />
        <div className="gutter flex flex-1 flex-col justify-center pb-10 pt-6 md:pb-12">
          <h1 className="shout">
            We don’t just make games, <br className="hidden md:block" />
            we create experiences.
          </h1>
          <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[44ch] text-xl leading-snug md:text-2xl">
              GoMobi is a game studio. We make open worlds you live in as somebody else.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="#games" className="btn btn-play">
                See our new releases
              </Link>
              <Link href="#studio" className="btn btn-line">
                How we make games
              </Link>
            </div>
          </div>
        </div>
        <div className="worlds">
          {worlds.map((world) => (
            <Link key={world.src} href={world.href} className="world">
              <Image src={world.src} alt={world.alt} fill sizes="(max-width: 768px) 60vw, 45vw" className="object-cover" priority />
            </Link>
          ))}
        </div>
      </div>

      <main>
        <section id="studio" className="bg-cream text-night" aria-labelledby="studio-title">
          <div className="gutter grid gap-14 py-24 md:grid-cols-[5fr_6fr] md:gap-20 md:py-36">
            <div>
              <div className="md:sticky md:top-16">
                <h2 id="studio-title" className="shout-2 text-blue">
                  Every game starts with a question
                </h2>
                <p className="mt-7 max-w-[44ch] text-xl leading-relaxed">
                  Who do you get to be? Before the map, the missions or the controls, we want to know whose life you are
                  stepping into, and why you would want to stay there.
                </p>
              </div>
            </div>
            <div className="space-y-16 md:space-y-24">
              <Belief src="/games/harbor/skyline.webp" alt="The hero hovers above the rooftops of Harbor City at sunset" title="Be somebody else">
                A lion with no pride. A man who can fly and hasn’t told anyone. We build the whole game around how it
                feels to be them.
              </Belief>
              <Belief src="/games/savannah/elephant.webp" alt="An elephant spreads its ears and warns a lion off" title="In a world that notices">
                Elephants gather round their calves when you come close. A village goes quiet when a lion roars in the
                dark. A street scatters, cheers, or stops to stare.
              </Belief>
              <Belief src="/games/harbor/farmland.webp" alt="The hero stands above patchwork fields at sunset" title="That keeps growing">
                A release is where the next part starts. We publish updates and devlogs, and build on what players tell
                us.
              </Belief>
            </div>
          </div>
        </section>

        <section className="releases bg-blue text-cream" aria-labelledby="releases-title">
          <div className="gutter pb-10 pt-20 md:pt-24">
            <h2 id="releases-title" className="shout-2">
              Our new releases
            </h2>
            <p className="mt-4 max-w-[46ch] text-xl leading-snug md:text-2xl">
              Two lives to try, both out now and free on Windows and Mac.
            </p>
          </div>
          <PlayerSelect />
        </section>

        <section className="bg-blue text-cream" aria-labelledby="news-title">
          <div className="gutter grid gap-8 py-20 md:grid-cols-[5fr_6fr] md:gap-20 md:py-28">
            <h2 id="news-title" className="shout-2">
              Studio news
            </h2>
            <ul className="divide-y divide-cream/25 border-y border-cream/25">
              {news.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="news-link">
                    <time dateTime={item.date} className="text-base text-cream/80">
                      {item.label}
                    </time>
                    <span className="mt-1 block text-2xl font-semibold leading-snug">{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="bg-play text-night" aria-labelledby="contact-title">
          <div className="gutter py-20 md:py-28">
            <h2 id="contact-title" className="max-w-[44ch] text-xl font-semibold leading-snug md:text-2xl">
              Press, players, partners, or just want to say hello? Write to the studio.
            </h2>
            <a href={`mailto:${site.email}`} className="shout-2 mail-link mt-5 inline-block normal-case">
              {site.email}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Belief({ src, alt, title, children }: { src: string; alt: string; title: string; children: React.ReactNode }) {
  return (
    <article>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
      </div>
      <h3 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none text-blue md:text-5xl">{title}</h3>
      <p className="mt-3 max-w-[54ch] text-xl leading-relaxed">{children}</p>
    </article>
  );
}
