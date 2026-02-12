import {
  Cpu,
  CircuitBoard,
  Cable,
  PcCase,
  Lightbulb,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Embedded System Development",
    description: "8051, PIC, ARM microcontroller-based project design and development.",
  },
  {
    icon: CircuitBoard,
    title: "FPGA Design & RTL",
    description: "Basic FPGA design, Verilog HDL coding, and RTL implementation.",
  },
  {
    icon: Cable,
    title: "Hardware Interfacing",
    description: "Sensor, actuator, and peripheral interfacing with prototyping.",
  },
  {
    icon: PcCase,
    title: "PCB Design & Simulation",
    description: "PCB layout design and circuit simulation using industry tools.",
  },
  {
    icon: Lightbulb,
    title: "IoT Academic Projects",
    description: "IoT-based academic project development and implementation.",
  },
  {
    icon: FileText,
    title: "Technical Documentation",
    description: "Technical documentation and report preparation for projects.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"Areas of Contribution"}
        </div>
        <h2 className="mb-4 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"What I Can Help With"}
        </h2>
        <p className="mb-12 text-sm text-muted-foreground">
          {"Currently expanding expertise through hands-on development and research-oriented projects."}
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:glow-blue"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
