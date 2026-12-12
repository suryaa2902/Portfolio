import { useEffect, useRef, useState, type RefObject } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { planPath, type Cell } from "@/lib/astar";

// Replace public/profile.jpg with your own photo to change this image.
const avatarImage = "/profile.jpg";

const contactLinks = [
  { label: "Call", href: "tel:+14708833236", icon: Phone, external: false },
  { label: "Email", href: "mailto:suryaa29ss@gmail.com", icon: Mail, external: false },
  { label: "LinkedIn", href: "https://linkedin.com/in/suryaa29ss", icon: Linkedin, external: true },
  { label: "GitHub", href: "https://github.com/suryaa2902", icon: Github, external: true },
];

const focusAreas = ["Sensor Fusion", "Autonomous Navigation", "Localization & Mapping"];

export function Hero({ onResume }: { onResume: () => void }) {
  const desktopMap = useRef<HTMLDivElement>(null);
  const mobileMap = useRef<HTMLDivElement>(null);

  const goToContact = () => {
    const el = document.getElementById("contact");
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-[85px]">
      <div className="relative flex flex-col lg:block lg:min-h-[calc(100svh-85px)]">
        {/* Left panel: map grid with the planned path (wide screens) */}
        <div ref={desktopMap} aria-hidden="true" className="hidden lg:block absolute inset-y-0 left-0 right-[39%]">
          <PlannedPath panel={desktopMap} variant="wide" />
        </div>

        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          src={avatarImage}
          alt="Suryaa Senthilkumar Shanthi"
          className="w-full h-[42svh] min-h-72 max-h-[480px] object-cover object-[50%_40%] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[39%] lg:h-full lg:max-h-none lg:object-[42%_60%]"
        />

        {/* Short strip of the same map under the photo (phones and tablets) */}
        <div ref={mobileMap} aria-hidden="true" className="lg:hidden relative h-32">
          <PlannedPath panel={mobileMap} variant="strip" />
        </div>

        <ContactIcons className="hidden lg:flex flex-col absolute top-8 right-[calc(39%+20px)]" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative container mx-auto px-6 md:px-12 pt-6 pb-20 lg:pt-10 lg:pb-44 lg:min-h-[calc(100svh-85px)] lg:flex lg:flex-col lg:justify-center lg:items-start lg:pointer-events-none"
        >
          {/* Both lines share the same left and right edges. The second line's size and the small
              negative margins (in em) come from the font's own letter widths, so they scale together. */}
          <h1 data-keepout className="mb-7 text-foreground w-fit uppercase leading-none whitespace-nowrap text-[clamp(4.5rem,21vw,9rem)] lg:text-[clamp(6rem,min(10.4vw,17svh),10rem)]">
            <span className="sr-only">Suryaa Senthilkumar Shanthi</span>
            <span aria-hidden="true" className="block font-bold tracking-[-0.02em] leading-[0.95] ml-[-0.034em]">Suryaa</span>
            <span aria-hidden="true" className="block mt-[0.2em] font-semibold tracking-[-0.02em] text-foreground/70 text-[0.3193em] ml-[-0.0375em]">Senthilkumar Shanthi</span>
          </h1>

          <h2 data-keepout className="font-sans font-light text-3xl md:text-4xl text-foreground/90 mb-3">Robotics Engineer</h2>
          <p data-keepout className="font-sans text-base xl:text-lg font-semibold text-foreground/85 text-balance mb-1.5">
            {focusAreas.map((area, i) => (
              <span key={area}>
                <span className="whitespace-nowrap">
                  {area}
                  {i < focusAreas.length - 1 && <span className="text-primary"> ·</span>}
                </span>{" "}
              </span>
            ))}
          </p>
          <p data-keepout className="font-sans text-base xl:text-lg font-light italic text-muted-foreground max-w-[34rem] lg:max-w-[30rem] xl:max-w-[34rem] mb-7">
            Building robots that know where they are, get where they're going, and trust their own data.
          </p>

          <div data-keepout className="flex flex-wrap gap-3 mb-7 lg:pointer-events-auto">
            <button onClick={onResume} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-foreground font-sans font-semibold hover:border-primary/60 hover:text-primary transition-colors cursor-pointer">
              <Download className="w-4 h-4" /> Resume (PDF)
            </button>
            <button onClick={goToContact} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-sans font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
              Get in touch <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <ContactIcons className="flex lg:hidden mb-7" />

          <div data-keepout className="font-sans text-base xl:text-lg space-y-1.5 lg:max-w-[30rem] xl:max-w-none">
            <p className="text-foreground/90">M.S. Electrical and Computer Engineering<span className="font-light text-muted-foreground">, Georgia Tech, USA</span></p>
            <p className="text-foreground/90">B.Tech. Electronics and Communication Engineering<span className="font-light text-muted-foreground">, SRMIST, India</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactIcons({ className }: { className: string }) {
  return (
    <div data-keepout className={`gap-3.5 z-10 ${className}`}>
      {contactLinks.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-center justify-center w-12 h-12 xl:w-[54px] xl:h-[54px] rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
        >
          <Icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}

type Point = [number, number];
type Plan = { w: number; h: number; cell: number; blocks: Point[]; path: Point[]; robot: number };

// Draws a grid map of the panel and the A* route from the bottom left to the photo.
// The page text and icons (anything marked data-keepout) count as obstacles, so the
// route is replanned whenever the layout changes. The robot is parked, not animated.
function PlannedPath({ panel, variant }: { panel: RefObject<HTMLDivElement | null>; variant: "wide" | "strip" }) {
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    const el = panel.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const update = () => setPlan(el.clientWidth ? makePlan(el, section, variant) : null);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    section.querySelectorAll("[data-keepout]").forEach((node) => observer.observe(node));
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, [panel, variant]);

  if (!plan) return null;
  const { w, h, cell, blocks, path, robot } = plan;
  const d = (pts: Point[]) => "M" + pts.map((p) => p.join(" ")).join("L");
  const gridId = `hero-grid-${variant}`;
  const at = path[robot];
  const next = path[robot + 1];

  return (
    <svg width={w} height={h} className="absolute inset-0">
      <defs>
        <pattern id={gridId} width={cell} height={cell} patternUnits="userSpaceOnUse">
          <path d={`M${cell} 0H0V${cell}`} fill="none" stroke="rgba(148,163,184,0.08)" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${gridId})`} />
      {blocks.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill="hsl(222 24% 17%)" shapeRendering="crispEdges" />
      ))}
      {at && next && (
        <>
          <g fill="none" stroke="hsl(var(--primary))" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
            <path d={d(path.slice(0, robot + 1))} />
            <path d={d(path.slice(robot))} strokeDasharray="2 11" />
          </g>
          <circle cx={path[0][0]} cy={path[0][1]} r={8} fill="hsl(var(--primary))" />
          <g transform={`translate(${at.join(" ")}) rotate(${(Math.atan2(next[1] - at[1], next[0] - at[0]) * 180) / Math.PI}) scale(${cell / 35})`}>
            {[[-18, -24], [4, -24], [-18, 16], [4, 16]].map(([x, y]) => (
              <rect key={`${x}${y}`} x={x} y={y} width={15} height={8} rx={3} fill="hsl(var(--background))" stroke="hsl(var(--foreground))" strokeWidth={2} />
            ))}
            <rect x={-23} y={-16} width={46} height={32} rx={7} fill="hsl(var(--primary))" />
            <circle cx={9} r={7} fill="hsl(var(--background))" />
          </g>
        </>
      )}
    </svg>
  );
}

function makePlan(el: HTMLElement, section: Element, variant: "wide" | "strip"): Plan {
  const box = el.getBoundingClientRect();
  const w = el.clientWidth;
  const h = el.clientHeight;
  const cell = variant === "wide" ? 40 : 26;
  const cols = Math.floor(w / cell);
  const rows = Math.floor(h / cell);
  const key = (x: number, y: number) => `${x},${y}`;

  // Text and icons, in panel coordinates
  const keepouts = variant === "strip" ? [] : [...section.querySelectorAll("[data-keepout]")]
    .map((node) => node.getBoundingClientRect())
    .filter((r) => r.width > 0)
    .map((r) => ({ left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top }));
  const taken = new Set<string>();
  for (const r of keepouts)
    for (let x = Math.floor(r.left / cell); x <= Math.floor(r.right / cell); x++)
      for (let y = Math.floor(r.top / cell); y <= Math.floor((r.bottom - 4) / cell); y++) taken.add(key(x, y));

  let start: Cell;
  let goal: Cell;
  let minRow = 0;
  let candidates: [number, number, number, number][]; // x, y, width, height in cells
  if (variant === "wide") {
    const text = keepouts.filter((r) => r.right < w * 0.97 && r.left < w * 0.5);
    const icons = keepouts.filter((r) => r.left >= w * 0.5);
    const below = Math.ceil(Math.max(0, ...text.map((r) => r.bottom)) / cell); // first row under the text
    start = [Math.floor(Math.min(w, ...text.map((r) => r.left)) / cell), rows - 2];
    goal = [cols - 1, Math.ceil(Math.max(0, ...icons.map((r) => r.bottom)) / cell)];
    // Blocks beside the text are one cell narrower than the gap, so the robot can pass
    const textEnd = Math.floor(Math.max(0, ...text.map((r) => r.right)) / cell);
    const passable = Math.min(3, cols - 2 - textEnd);
    candidates = [
      [Math.round(cols * 0.45), rows - 2, 3, 2],
      [Math.round(cols * 0.27), below, 2, 2],
      [Math.round(cols * 0.64), below, 2, 2],
      [cols - passable, below - 3, passable, 2],
      [textEnd + 1, below - 7, passable, 2],
    ];
    minRow = goal[1]; // approach from below, not over the top of the name
  } else {
    start = [1, rows - 1];
    goal = [cols - 3, 0];
    candidates = [
      [Math.round(cols * 0.28), rows - 2, 2, 2],
      [Math.round(cols * 0.48), 0, 2, 2],
      [cols - 3, rows - 2, 2, 2],
    ];
  }

  // Keep only blocks that sit clear of the text and the endpoints
  const clear = candidates
    .map(([x, y, bw, bh]) => Array.from({ length: Math.max(0, bw) * bh }, (_, i): Cell => [x + (i % bw), y + Math.floor(i / bw)]))
    .filter((cells) => cells.length > 0 && cells.every(([x, y]) => x >= 0 && y > minRow - 1 && x < cols && y < rows && !taken.has(key(x, y)) && key(x, y) !== key(...start) && key(x, y) !== key(...goal)));

  // If the blocks seal off the route on an unusual screen size, drop them one at a time
  let route: Cell[] = [];
  while (true) {
    const blocked = new Set([...taken, ...clear.flat().map((c) => key(...c))]);
    blocked.delete(key(...start));
    route = planPath(start, goal, (x, y) => x >= start[0] && y >= minRow && x < cols && y < rows && !blocked.has(key(x, y)));
    if (route.length || !clear.length) break;
    clear.pop();
  }

  const path = route.map(([x, y]): Point => [(x + 0.5) * cell, (y + 0.5) * cell]);
  let robot = 0;
  if (path.length) {
    // Park about 60% of the way along, at the nearest point with room around the robot
    const room = ([x, y]: Point) => Math.min(Infinity, ...keepouts.map((r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))));
    const ideal = Math.floor((path.length + 1) * 0.6);
    const options = path.map((_, i) => i).sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal));
    robot = options.find((i) => room(path[i]) >= 36) ?? Math.min(ideal, path.length - 1);
    const end = path[path.length - 1];
    path.push(variant === "wide" ? [w, end[1]] : [end[0], 0]);
  }
  return { w, h, cell, blocks: clear.flat(), path, robot };
}
