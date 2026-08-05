"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { TEAM, type TeamMember } from "@/lib/data";
import { cn } from "@/lib/utils";

function MemberCard({ member }: { member: TeamMember }) {
  const t = useTranslations("team");
  const Icon = member.icon;
  const accent = member.accent === "lime" ? "bg-brand-lime text-ink" : "bg-brand-blue text-white";

  return (
    <StaggerItem className="group relative flex flex-col overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-ink/5 lift hover:-translate-y-2 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        <Image
          src={member.image}
          alt={t(`members.${member.key}.name`)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Hover overlay with bio + socials */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/30 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <p className="translate-y-4 text-sm leading-relaxed text-white/90 transition-transform duration-500 group-hover:translate-y-0">
            {t(`members.${member.key}.bio`)}
          </p>
          <div className="mt-4 flex translate-y-4 gap-2 transition-transform delay-75 duration-500 group-hover:translate-y-0">
            {[Instagram, Linkedin, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="social link"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-brand-lime hover:text-ink"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <span
          className={cn(
            "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow-sm",
            accent,
          )}
        >
          {t(`members.${member.key}.role`)}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-ink">
          {t(`members.${member.key}.name`)}
        </h3>
        <div className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <Icon className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
          {t(`members.${member.key}.specialty`)}
        </div>
      </div>
    </StaggerItem>
  );
}

export function Team() {
  const t = useTranslations("team");
  return (
    <section id="team" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-edge">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          align="center"
          className="mx-auto max-w-2xl"
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <MemberCard key={m.key} member={m} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
