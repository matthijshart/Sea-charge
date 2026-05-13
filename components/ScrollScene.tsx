"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  ["Aanvragen", "Je boekt een laadmoment met locatie op de gracht."],
  ["Wij varen naar je toe", "Onze laadboot navigeert direct naar jouw sloop."],
  ["Koppelen en snelladen", "Veilig koppelen, hoog vermogen, minimale stilstand."],
  ["Direct verder varen", "Zodra je niveau goed is, vaar je direct door."],
];

export default function ScrollScene() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 32, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });

      gsap.to("[data-hero-image]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: "[data-hero]", scrub: true, start: "top top", end: "bottom top" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="overflow-x-hidden">
      <section data-hero className="relative min-h-screen border-b border-white/10">
        <div className="absolute inset-0" data-hero-image>
          <Image src="https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1800&q=80" alt="Placeholder hero van laadboot op Amsterdamse gracht" fill className="object-cover opacity-35" priority />
        </div>
        <div className="section-shell relative flex min-h-screen flex-col justify-end pb-20 pt-28">
          <p className="mb-8 text-xs uppercase tracking-[0.28em] text-electric/90">Sea Charge · Amsterdam</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-hero md:text-7xl">Snelladen op de gracht.<br/>Wij laden sloepen bij waar ze liggen.</h1>
          <p className="mt-8 max-w-2xl text-lg text-foam/75">Geen omweg naar de laadpaal. Geen onnodige stilstand. Laadservice als infrastructuur op het water.</p>
          <div className="mt-12 flex gap-4">
            <button className="rounded-full bg-electric px-7 py-3 text-sm font-semibold text-marine">Plan een demo</button>
            <button className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold">Word pilotpartner</button>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-16 py-28 md:grid-cols-2">
        <div data-reveal>
          <p className="text-sm uppercase tracking-[0.22em] text-electric/80">Het probleem</p>
          <h2 className="mt-4 text-4xl font-semibold">Naar de laadpaal varen kost vaart.</h2>
          <p className="mt-5 text-foam/75">Elektrische sloepen verliezen tijd aan omvaren, wachttijd en plannen rond vaste infrastructuur.</p>
        </div>
        <div data-reveal className="rounded-3xl border border-white/15 bg-canal/50 p-8">
          <p className="mb-3 text-foam/60">Traditioneel</p><p className="text-2xl">Sloep → laadpaal → wachten → terug</p>
          <div className="my-7 h-px glass-line" />
          <p className="mb-3 text-electric">Sea Charge</p><p className="text-2xl">Laadboot → jouw locatie → direct door</p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="section-shell">
          <h3 data-reveal className="text-4xl font-semibold">Hoe het werkt</h3>
        </div>
        <div className="mt-10 space-y-6 section-shell">
          {steps.map(([t, d], i) => (
            <article key={t} data-reveal className="rounded-2xl border border-white/15 bg-white/[0.03] p-7 md:flex md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-electric/80">Stap {i + 1}</p>
                <h4 className="mt-2 text-2xl font-medium">{t}</h4>
              </div>
              <p className="mt-3 max-w-xl text-foam/70 md:mt-0">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-28">
        <h3 data-reveal className="text-4xl font-semibold">Praktisch vandaag. Slimmer morgen.</h3>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article data-reveal className="rounded-3xl border border-electric/30 bg-canal/40 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-electric">Huidige oplossing</p>
            <h4 className="mt-3 text-2xl">Mobiele laadboot op 100% ecologisch gas.</h4>
            <p className="mt-4 text-foam/75">Een robuuste tussenstap die vandaag schaalbaar laden op locatie mogelijk maakt in het centrum.</p>
          </article>
          <article data-reveal className="rounded-3xl border border-white/20 bg-white/[0.02] p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-foam/60">Roadmap</p>
            <h4 className="mt-3 text-2xl">Volgende fase: batterijgedreven energieplatform.</h4>
            <p className="mt-4 text-foam/75">Zelfde service-model, nog stiller en emissiearm — ontworpen als volgende evolutie.</p>
          </article>
        </div>
      </section>

      <section className="section-shell py-24">
        <div data-reveal className="rounded-[2rem] border border-white/20 p-10 md:p-14">
          <p className="text-sm uppercase tracking-[0.22em] text-electric">Amsterdam context</p>
          <h3 className="mt-4 text-4xl font-semibold">Gemaakt voor de grachtengordel. Gebouwd voor schaal.</h3>
          <p className="mt-5 max-w-3xl text-foam/75">In een stad met compacte waterwegen, veel elektrische sloepen en groeiende duurzaamheidsdruk is mobiele laadinfrastructuur logisch. De drie kruisen (XXX) staan subtiel als ritme voor stad, water en energie.</p>
        </div>
      </section>

      <section className="section-shell pb-28 pt-10">
        <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-electric/40 bg-gradient-to-br from-canal to-marine p-10 md:p-14">
          <p className="text-sm uppercase tracking-[0.2em] text-electric">Pilot 2026</p>
          <h3 className="mt-4 max-w-3xl text-4xl font-semibold">Laten we de eerste vloot op de gracht slimmer laden.</h3>
          <p className="mt-4 max-w-2xl text-foam/75">Voor sloepverhuurders, booteigenaren, partners en investeerders die elektrische vaart operationeel beter willen maken.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button className="rounded-full bg-electric px-7 py-3 text-sm font-semibold text-marine">Plan een demo</button>
            <button className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold">Start pilotgesprek</button>
          </div>
        </div>
      </section>
    </main>
  );
}
