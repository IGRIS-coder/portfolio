import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Intern",
    company: "Bharat Sanchar Nigam Limited (BSNL), India",
    description:
      "Studied telecom transmission systems, switching operations, and network monitoring practices. Gained practical exposure to real-time telecom network infrastructure.",
  },
  {
    role: "Intern",
    company: "IMBED Software, India",
    description:
      "Exposure to embedded development environment and practical software-hardware integration concepts. Worked on understanding embedded toolchains and debugging workflows.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"Experience"}
        </div>
        <h2 className="mb-12 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"Professional Internships"}
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 hidden h-full w-px bg-border md:block" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative flex gap-6 md:ml-5 md:pl-8">
                {/* Timeline dot */}
                <div className="hidden md:block absolute -left-8 top-5 h-3 w-3 rounded-full border-2 border-primary bg-background" />

                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary md:hidden">
                  <Briefcase className="h-6 w-6" />
                </div>

                <div className="flex-1 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {exp.role}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-primary">
                    {exp.company}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
