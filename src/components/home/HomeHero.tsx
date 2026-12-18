import Image from "next/image";

// The opening of Home: the name in huge faint type, the headline, and the
// portrait melting into the dark
export function HomeHero() {
  return (
    <div className="on-ink relative overflow-hidden bg-ink text-paper">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 m-0 text-center font-display text-[140px] leading-[0.8] font-semibold tracking-[-0.055em] whitespace-nowrap text-ink-raised select-none lg:top-[110px] lg:text-[300px]"
      >
        Ulikhaya
      </p>
      <section
        aria-labelledby="hero-title"
        className="relative z-10 mx-auto flex max-w-[1200px] flex-col lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-12 lg:px-16"
      >
        <div className="settle order-2 -mt-20 flex flex-col gap-6 px-6 pb-14 pl-12 lg:order-1 lg:mt-0 lg:gap-7 lg:px-0 lg:pb-28 lg:pl-14">
          <h1 id="hero-title" className="font-display text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[4rem]">
            Hi, I&apos;m Ulikhaya. I build software for the people around me.
          </h1>
          <p className="max-w-[32em] text-base text-mist lg:text-xl">
            Software developer and founder in KwaZulu-Natal. I&apos;m currently in the last year of studying Software Development and shipping
            products for small businesses and student consumers.
          </p>
        </div>
        <Image
          src="/images/ulikhaya.webp"
          alt="Ulikhaya Mazibuko"
          width={1115}
          height={1410}
          priority
          className="melt order-1 mx-auto mt-6 block aspect-[1115/1410] w-[78%] object-cover lg:order-2 lg:mt-[120px] lg:w-full"
        />
      </section>
    </div>
  );
}
