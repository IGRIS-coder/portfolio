import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AXI4-Lite Slave Interface Implementation on FPGA",
    description:
      "Designed and implemented an AXI4-Lite slave interface using Verilog HDL on FPGA. Performed RTL design, simulation, and hardware validation using Vivado. Verified protocol compliance using structured testbenches.",
    tools: ["Verilog HDL", "Xilinx Vivado", "FPGA Dev Board"],
    outcome:
      "Functional FPGA-based communication interface suitable for peripheral control systems.",
      link:""
  },
  {
    title: "Microcontroller-Based Embedded System with Peripheral Interfacing",
    description:
      "Developed ARM/PIC-based embedded system interfacing sensors, LCD, and actuators. Implemented control logic using Embedded C and validated hardware modules through systematic debugging.",
    tools: ["Embedded C", "Keil / MPLAB", "PCB Design Software"],
    outcome:
      "Successfully built and tested a functional hardware prototype.",
      link:""
  },
  {
    title: "Telecom Infrastructure Study - BSNL Internship",
    description:
      "Studied live telecom transmission and switching systems. Observed digital and analog communication protocols, bandwidth usage, and fault identification procedures.",
    tools: ["Telecom Systems", "Network Monitoring", "Signal Analysis"],
    outcome:
      "Practical exposure to real-time telecom network operations.",
      link:""
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"Projects"}
        </div>
        <h2 className="mb-12 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"Featured Work"}
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:glow-blue"
            >
              {/* Icon header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <a href={project.link}><ExternalLink className="h-5 w-5" /></a>
                  
                </div>
              </div>

              <h3 className="mb-3 text-lg font-semibold leading-snug text-card-foreground">
                {project.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Outcome */}
              <div className="mb-4 rounded-md bg-primary/5 border border-primary/10 p-3">
                <p className="text-xs font-medium text-primary">{"Outcome"}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {project.outcome}
                </p>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
