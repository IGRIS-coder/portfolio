import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    degree: "Bachelor of Engineering (B.E.)",
    field: "Electronics and Communication Engineering",
    institution: "Government College of Engineering, Bodinayakkanur, Theni",
    year: "2026",
  },
  {
    icon: GraduationCap,
    degree: "Diploma",
    field: "Electronics and Communication Engineering",
    institution: "Alagappa Government Polytechnic College",
    year: "2023",
  },
  {
    icon: Award,
    degree: "Certification",
    field: "Certified Typewriting Course",
    institution: "",
    year: "",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"Education"}
        </div>
        <h2 className="mb-12 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"Academic Background"}
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 hidden h-full w-px bg-border md:block" />

          <div className="flex flex-col gap-8">
            {education.map((item, i) => (
              <div key={i} className="relative flex gap-6 md:ml-5 md:pl-8">
                {/* Timeline dot */}
                <div className="hidden md:block absolute -left-8 top-5 h-3 w-3 rounded-full border-2 border-primary bg-background" />

                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary md:hidden">
                  <item.icon className="h-6 w-6" />
                </div>

                <div className="flex-1 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {item.field}
                      </p>
                    </div>
                    {item.year && (
                      <span className="rounded-md bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {item.year}
                      </span>
                    )}
                  </div>
                  {item.institution && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.institution}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
