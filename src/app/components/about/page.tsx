"use client";

import { personalData } from "@/../utils/Data/PersonalData";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">
              02 / About
            </p>
          </div>
          <div className="max-w-4xl">
            <h2 className="mb-10 text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              Building practical software and learning through implementation.
            </h2>
            <p className="max-w-3xl text-xl leading-9 text-slate-400 md:text-2xl md:leading-[1.6]">
              {personalData.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
