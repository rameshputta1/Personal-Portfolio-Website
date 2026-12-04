"use client";

import { Blocks, Globe2, Server } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, accessible interfaces with React and Next.js.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Creating application logic and API routes for practical web products.",
    icon: Server,
  },
  {
    number: "03",
    title: "Full-Stack Applications",
    description:
      "Connecting interfaces, server-side logic, and persistent data into complete products.",
    icon: Blocks,
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 lg:py-40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-red-500">
              03 / Capabilities
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              What I can build
            </h2>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {capabilities.map((item) => (
            <article
              key={item.number}
              className="group min-h-64 bg-[#080808] p-8 md:p-10"
            >
              <div className="mb-12 flex items-start justify-between">
                <item.icon className="h-6 w-6 text-red-500 transition-transform duration-300 group-hover:-translate-y-1" />
                <span className="font-mono text-xs text-slate-600">
                  {item.number}
                </span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="max-w-md leading-7 text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
