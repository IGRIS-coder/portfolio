import { Cpu, CircuitBoard, Wrench, ShieldCheck } from "lucide-react";

const highlights = [
  { icon: Cpu, label: "Embedded C & Microcontroller Development" },
  { icon: CircuitBoard, label: "Verilog & RTL Design" },
  { icon: Wrench, label: "Hardware Prototyping" },
  { icon: ShieldCheck, label: "Secure Communication Architectures" },
];

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {"About Me"}
        </div>
        <h2 className="mb-12 text-3xl font-bold text-card-foreground sm:text-4xl text-balance">
          {"Bridging Hardware & Real-World Solutions"}
        </h2>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="mb-6 leading-relaxed text-muted-foreground">
              {"Pandimurugan is an Electronics and Communication Engineering graduate with strong interest in embedded systems, FPGA architecture, and secure IoT implementations. He focuses on building practical, problem-solving projects that bridge hardware design with real-world applications."}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {"His passion lies in learning emerging technologies and applying them to develop efficient, reliable, and secure systems. From microcontroller programming to FPGA-based digital design, he brings a disciplined, engineering-focused approach to every project."}
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40 hover:glow-blue"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-card-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
