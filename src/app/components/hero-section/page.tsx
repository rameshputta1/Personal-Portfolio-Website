"use client";

import { personalData } from "@/../utils/Data/PersonalData";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";

const HeroSection = () => (
  <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/5 py-20">
    <div className="absolute right-[-12rem] top-[-12rem] h-[32rem] w-[32rem] rounded-full border border-red-500/10" />
    <div className="container relative z-10 mx-auto px-4 lg:px-8">
      <div className="grid items-end gap-14 lg:grid-cols-[1fr_280px] lg:gap-8">
        <div>
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.35em] text-red-500">
            01 / Introduction
          </p>
          <h1 className="max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-white">
            Ramesh
            <br />
            <span className="text-slate-500">Putta.</span>
          </h1>
          <div className="mt-10 flex max-w-3xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg leading-8 text-slate-400 md:text-xl">
              Computer Science student building practical web applications and
              exploring full-stack development.
            </p>
            <Link
              href="/#projects"
              className="group flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:bg-red-500"
            >
              <span className="flex flex-col items-center gap-2">
                View work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </span>
            </Link>
            <Link
              href="/#contact"
              className="group flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:bg-red-500"
            >
              <span className="flex flex-col items-center gap-2">
                Contact Me
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </span>
            </Link>
          </div>
        </div>

        <aside className="hidden border-l border-white/10 pl-8 lg:block">
          <div className="relative mb-6 aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src={personalData.profile}
              alt={personalData.name}
              fill
              sizes="280px"
              className="object-cover"
              priority
            />
          </div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
            Currently
          </p>
          <p className="mb-8 text-sm leading-7 text-slate-300">
            {personalData.education}
            <br />
            {personalData.educationDuration}
          </p>
          <div className="flex gap-3">
            {personalData.github && (
              <Link
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 text-slate-400 hover:border-red-500 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </Link>
            )}
            {personalData.linkedIn && (
              <Link
                href={personalData.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 text-slate-400 hover:border-red-500 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            )}
            {personalData.twitter && (
              <Link
                href={personalData.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm font-bold text-slate-400 hover:border-red-500 hover:text-white"
              >
                𝕏
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default HeroSection;
