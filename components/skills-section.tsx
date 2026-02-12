import { Cpu, CircuitBoard, Radio, Monitor, Settings } from "lucide-react";

const skillCategories = [
  {
    icon: Cpu,
    title: "Embedded Systems & Hardware",
    skills: [
      "8051, PIC, ARM (Basic to Intermediate)",
      "Embedded C Programming",
      "Peripheral Interfacing (LCD, Sensors, Motors, ADC/DAC)",
      "PCB Design & Debugging",
      "Circuit Design & Analysis",
    ],
  },
  {
    icon: CircuitBoard,
    title: "FPGA & Digital Design",
    skills: [
      "Verilog HDL",
      "AXI4-Lite Interface Implementation",
      "RTL Design & Simulation",
      "Vivado Toolchain",
      "FPGA-based Accelerator Basics",
    ],
  },
  {
    icon: Radio,
    title: "Communication & Networking",
    skills: [
      "Digital & Analog Communication",
      "Telecom Transmission & Switching",
      "Signal Integrity & Bandwidth Analysis",
      "Network Monitoring Fundamentals",
    ],
  },
  {
    icon: Monitor,
    title: "Software & Tools",
    skills: [
      "MATLAB (Simulation & Signal Processing)",
      "Proteus / Multisim",
      "Keil / MPLAB",
      "PCB Design Tools",
    ],
  },
  {
    icon: Settings,
    title: "Additional Skills",
    skills: [
      "Technical Documentation",
      "Hardware Troubleshooting",
      "System-Level Architecture Design",
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"Skills & Expertise"}
        </div>
        <h2 className="mb-12 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"Technical Proficiency"}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:glow-blue"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-card-foreground">
                  {cat.title}
                </h3>
              </div>
              <ul className="flex flex-col gap-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
