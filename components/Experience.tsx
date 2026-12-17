import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import { clients, roles, skillGroups } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line px-[6vw] py-[70px] md:py-[110px]">
      <Reveal>
        <SectionTag num="02" label="The Record" />
      </Reveal>

      <div className="divide-y divide-line border-y border-line">
        {roles.map((role, i) => (
          <Reveal key={role.title} delay={i * 100} className="group py-9">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="display text-[clamp(32px,5vw,64px)] leading-[0.95] text-paper transition-colors duration-300 group-hover:text-gold">
                {role.title}
              </h3>
              <span className="font-mono text-[13px] tracking-[0.05em] text-gold">
                {role.meta}
              </span>
            </div>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.7] text-body">{role.did}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Skills &amp; technologies used
          </div>
        </Reveal>
        <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 80}>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {group.label}
              </div>
              <p className="mt-2 font-mono text-[12.5px] leading-[1.8] text-muted">
                {group.items.join(" · ")}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Client sites — live
          </div>
        </Reveal>
        <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, i) => (
            <Reveal key={client.name} delay={i * 40}>
              <a
                href={client.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 w-fit items-center border-b border-line pb-1.5 font-mono text-sm text-paper transition-all duration-200 hover:translate-x-1 hover:border-gold hover:text-gold"
              >
                {client.name}&nbsp;↗
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
