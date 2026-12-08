import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "@/components/nav";
import { Mail, Phone, Download, ExternalLink, Briefcase, Layers, GraduationCap, Code, Cpu, Activity, Bot, Terminal, Github, Linkedin, X, ImageIcon, Users } from "lucide-react";

// Replace public/profile.jpg with your own photo to change this image.
const avatarImage = "/profile.jpg";

// Project filter categories, in the same order as the cards in the Projects section
const projectFilters = ["All", "Computer Architecture", "Chip Design", "Embedded & Software"];
const projectCategories = [["Computer Architecture"],["Chip Design"],["Computer Architecture"],["Computer Architecture"],["Embedded & Software"],["Computer Architecture","Chip Design"],["Embedded & Software"]];

export function Home() {
  const [sramDetailOpen, setSramDetailOpen] = useState(false);
  const [cacheDetailOpen, setCacheDetailOpen] = useState(false);
  const [pipelineDetailOpen, setPipelineDetailOpen] = useState(false);
  const [oooDetailOpen, setOooDetailOpen] = useState(false);
  const [krittikaReportOpen, setKrittikaReportOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [robolabsDetailOpen, setRobolabsDetailOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const showProject = (cats: string[]) => projectFilter === "All" || cats.includes(projectFilter);

  return (
    <div className="min-h-screen relative circuit-pattern">
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-background/80 via-background to-background z-0"></div>
      
      <Nav />

      <main className="relative z-10 container mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Hero Section */}
        <section id="home" className="min-h-[85vh] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-12 sm:gap-8 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl flex-1 min-w-0"
          >
            {/* Both lines spread to the wider one's width; last name is 1/3 the height of the first */}
            <h1 className="inline-block mb-8 text-foreground">
              <span className="sr-only">Suryaa Senthilkumar Shanthi</span>
              <span aria-hidden="true" className="flex justify-between text-7xl md:text-8xl lg:text-9xl font-bold leading-none uppercase">
                {"Suryaa".split("").map((ch, i) => <span key={i}>{ch}</span>)}
              </span>
              <span aria-hidden="true" className="flex justify-between mt-2 md:mt-3 text-[24px] md:text-[32px] lg:text-[42px] font-semibold leading-none uppercase text-foreground/70">
                {"Senthilkumar Shanthi".split("").map((ch, i) =>
                  ch === " " ? <span key={i} className="w-[0.35em]" /> : <span key={i}>{ch}</span>
                )}
              </span>
            </h1>

            <h2 className="font-sans font-light text-3xl md:text-4xl text-foreground/90 mb-3">
              Robotics Engineer
            </h2>
            <div className="font-sans w-fit max-w-full mb-8 space-y-1.5">
              <p className="text-base md:text-lg font-semibold text-foreground/85 text-balance">
                Sensor Fusion <span className="text-primary">·</span> Autonomous Navigation <span className="text-primary">·</span> Reliable Embedded Systems
              </p>
              <p className="w-0 min-w-full text-base md:text-lg font-light italic text-muted-foreground">
                Building robots that know where they are, get where they're going, and trust their own data.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              <button onClick={() => setCvOpen(true)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card/40 text-foreground font-sans font-semibold hover:border-primary/60 hover:text-primary transition-colors cursor-pointer">
                <Download className="w-4 h-4" /> Resume (PDF)
              </button>
              <button onClick={() => { const el = document.getElementById("contact"); if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" }); }} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-sans font-semibold hover:bg-primary/90 transition-colors cursor-pointer">
                Get in touch <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="font-sans text-lg md:text-xl space-y-2">
              <p className="text-foreground/90">M.S. Electrical and Computer Engineering<span className="font-light text-muted-foreground">, Georgia Tech, USA</span></p>
              <p className="text-foreground/90">B.Tech. Electronics and Communication Engineering<span className="font-light text-muted-foreground">, SRMIST, India</span></p>
            </div>
          </motion.div>

          <HeroPhoto />
        </section>

        {/* About Section */}
        <section id="about" className="py-24 border-t border-border">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <SectionHeader number="01" eyebrow="ABOUT" title="I AM" />
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I am a robotics engineer building robots that can work out where they are, plan a path and move through the real world on their own.
                </p>
                <p>
                  Day to day, I build autonomous navigation systems from the ground up. That includes EKF-based sensor fusion that combines IMU, wheel odometry and navigation sensors to estimate the robot's pose, A* path planning with collision avoidance, and Pure Pursuit control for smooth motion. I also work on the layer that connects these pieces. I run real-time vision on edge hardware like the Raspberry Pi and Jetson Nano, send that data to embedded controllers over custom serial protocols and keep everything in sync under tight timing constraints. Right now I'm exploring SLAM-based localization and moving our navigation stack to ROS 2.
                </p>
                <p>
                  My path into robotics started with silicon. I earned my M.S. in Electrical and Computer Engineering from Georgia Tech, where I focused on computer architecture, embedded systems and VLSI. Before that, I did my B.Tech in Electronics and Communication Engineering at SRM in Chennai. I've designed RTL and I2C state machines in SystemVerilog, prototyped on FPGAs, built cache and out-of-order pipeline simulators, and deployed neural networks on AR hardware. That background shapes how I approach robotics: I like knowing what's happening at every layer, from the transistor to the trajectory.
                </p>
                <p>
                  Outside of robots, I've also published research at IEEE ICCCT 2025 on ultrasound image analysis of the carotid artery, an early step toward detecting stroke risk.
                </p>
                <p>
                  I'm always happy to talk about autonomy, embedded systems or interesting hardware problems, so feel free to reach out.
                </p>
              </div>

              {/* Quick links to the main sections */}
              <div className="flex flex-wrap gap-4 mt-10">
                {[
                  { label: "Experience", id: "experience", icon: Briefcase },
                  { label: "Education", id: "education", icon: GraduationCap },
                  { label: "Projects", id: "projects", icon: Layers },
                  { label: "Skills", id: "skills", icon: Code },
                ].map(({ label, id, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" }); }}
                    className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-border bg-card/40 font-sans font-semibold text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <Icon className="w-5 h-5" /> {label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 border-t border-border">
          <SectionHeader number="02" eyebrow="EXPERIENCE" title="WHERE I'VE WORKED" />
          <div className="mt-12 space-y-12">
            <CompanyGroup
              company="Robolabs, LLC"
              location="Dublin, CA"
              onReadMore={() => setRobolabsDetailOpen(true)}
              roles={[
                {
                  title: "Robotics Systems Engineer",
                  date: "May 2025–Present",
                  bullets: [
                    "Engineered a real-time autonomous mobile robot platform with EKF-based multi-sensor fusion (dual navigation sensors, IMU, and wheel odometry) for continuous 3-DOF pose estimation, paired with A* grid-based path planning with collision avoidance and a Pure Pursuit controller with adaptive speed ramping that tracks paths smoothly at higher speeds while holding <3 cm position tolerance",
                    "Built a heterogeneous compute pipeline linking a Raspberry Pi (YOLO-based object detection at 15 Hz) to an ARM embedded controller over a custom CRC32-validated serial protocol, with a high-priority receive thread and mutex-protected shared state that reject corrupted packets and prevent race conditions, cutting end-to-end latency by roughly 40% versus the earlier single-threaded design",
                    "Designed a multi-stage object acquisition pipeline driven by a non-blocking FSM coordinating optical sensors and a 4-stage actuator system, including hue-based object classification for selective manipulation",
                    "Currently investigating SLAM-based localization approaches and porting the navigation stack to ROS 2"
                  ],
                  skills: ["C++", "Sensor Fusion", "Autonomous Navigation", "Firmware Design/Debug"]
                }
              ]}
            />
          </div>

          {/* Internships, part of Experience */}
          <div id="internships" className="flex items-center gap-4 mt-20 mb-8">
            <h3 className="text-lg md:text-xl font-bold font-mono tracking-tight text-foreground/80">INTERNSHIPS</h3>
            <div className="h-px bg-border flex-grow"></div>
          </div>
          <div className="space-y-12">
            <CompanyGroup
              company="Biio.ai"
              location="San Francisco, CA"
              roles={[
                {
                  title: "ASIC & Embedded Design Intern",
                  date: "Jan 2025–May 2025",
                  bullets: [
                    "SystemVerilog-based feature extraction pipeline with I2C master-slave communication protocol",
                    "Protocol-accurate FSM supporting read/write ops over I2C with edge-detection, clock stretching, ACK/NACK logic",
                    "Synthesizable top-level wrapper integrating streaming data modules with parameterized signal widths",
                    "Improved RTL verification efficiency by 35%"
                  ],
                  skills: ["SystemVerilog", "Xilinx Vivado", "RTL Design", "I2C Protocol", "FSM Design", "ASIC Design"]
                }
              ]}
            />

            <CompanyGroup
              company="Geopogo"
              location="Berkeley, CA"
              roles={[
                {
                  title: "Embedded Software Development Engineer (Contract)",
                  date: "Jul 2024–Dec 2024",
                  bullets: [
                    "ZoneQuest platform data integration; ML algorithms improved UI performance by 10%",
                    "Integrated Generative AI system into Magic Leap 2 device for real-time processing"
                  ],
                  skills: ["Machine Learning", "DNN Optimization", "Generative AI"]
                },
                {
                  title: "AR & Embedded Systems Design Intern",
                  date: "May 2023–Dec 2023",
                  bullets: [
                    "3D models for industrial applications using Unity Engine",
                    "AR models with hardware-level I/O, XR plugins, I2C, GPIO, real-time debugging"
                  ],
                  skills: ["Embedded Systems", "RTOS", "Multi-threading", "Unity Engine", "AR/VR"]
                }
              ]}
            />

            <CompanyGroup
              company="Decibels Lab"
              location="Bengaluru, India"
              roles={[
                {
                  title: "RTL Design Intern",
                  date: "May 2021–Jul 2021",
                  bullets: [
                    "RTL code blocks in Verilog on Vivado; enhanced FPGA operational efficiency by 20%",
                    "Timing analysis, constraint validation using check_timing and report_clocks"
                  ],
                  skills: ["RTL Design", "FPGA Development", "Xilinx Vivado", "Static Timing Analysis"]
                }
              ]}
            />

            {/* Business & marketing internship */}
            <p className="text-xs font-mono text-muted-foreground tracking-wider pt-4">{"// BUSINESS & MARKETING"}</p>
            <CompanyGroup
              company="iSchoolConnect"
              location="Mumbai, India (Remote)"
              roles={[
                {
                  title: "Marketing Intern · Regional Community HR Lead",
                  date: "Jun 2021–Dec 2021",
                  bullets: [
                    "Organized and hosted 30+ live events and 2 national-scale events for students pursuing graduate study abroad, partnering with the Partnerships & Events team",
                    "Led 11 city-based student community teams, 8 across South and West India plus Dubai, Dhaka, and Colombo, each building connections with universities and colleges in its region",
                    "Recruited and managed 150+ people across these teams, working through 44 functional leads in marketing, HR, partnerships, and data analytics",
                    "Created and supervised Instagram content aimed at undergraduates planning a master's or PhD abroad",
                    "Collaborated cross-functionally with Marketing, Data Analytics, and Partnerships teams, contributing to 20%+ month-over-month growth"
                  ],
                  skills: ["Event Management", "Community Building", "Team Leadership", "Social Media Marketing", "Recruitment"]
                },
                {
                  title: "HR Intern",
                  date: "Nov 2020–May 2021",
                  bullets: [
                    "Handled recruitment for the city-based student community teams, sourcing and bringing on new members as the network grew",
                    "Planned and hosted team-building events to keep community teams engaged and connected",
                    "Promoted to Regional Community HR Lead after 7 months"
                  ],
                  skills: ["Recruitment", "Team Building", "Event Planning"]
                }
              ]}
            />
          </div>
        </section>

        {/* Talks & Outreach Section */}
        <section id="talks" className="py-24 border-t border-border">
          <SectionHeader number="03" eyebrow="TALKS" title="WHERE I'VE SPOKEN" />
          <div className="mt-12 space-y-12">
            <CompanyGroup
              company="Robolabs Summer Academy"
              location="UC Berkeley · Berkeley, CA"
              roles={[
                {
                  title: "Speaker — \"How Autonomous Robots See, Think, and Move\"",
                  date: "Jul 2026",
                  bullets: [
                    "Invited back as a returning speaker to present the autonomous robot I engineered, end to end, to nearly 30 high school students",
                    "Walked through how the robot uses computer vision and sensor fusion to perceive its surroundings, plan paths, and make decisions on its own",
                    "Built on the previous year's CNN and object detection fundamentals to connect theory to a working real-world system"
                  ],
                  skills: ["Public Speaking", "Technical Storytelling", "Product Demo"],
                  photos: [
                    { src: "/ucbtalk.jpg", caption: "Presenting at Robolabs Summer Academy 2026, UC Berkeley" }
                  ]
                },
                {
                  title: "Speaker — \"How Machines See: Computer Vision and Object Detection\"",
                  date: "Jul 2025",
                  bullets: [
                    "Introduced 20+ high school students with no technical background to convolution, CNNs, and the basics of object detection",
                    "Turned core computer vision concepts into intuitive, visual explanations for a first-time audience"
                  ],
                  skills: ["Public Speaking", "Computer Vision", "STEM Outreach"]
                }
              ]}
            />
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 border-t border-border">
          <SectionHeader number="04" eyebrow="EDUCATION" title="WHERE I STUDIED" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <EducationCard 
              school="Georgia Institute of Technology"
              degree="M.S., Electrical and Computer Engineering"
              date="Aug 2022–May 2024"
              location="Atlanta, GA"
              gpa="3.67/4"
              courses="Adv Computer Architecture, Embedded Systems Design, Adv Programming Techniques, Adv VLSI Systems, Hardware Machine Learning"
              logo="/gt-logo.png"
            />
            
            <EducationCard 
              school="SRM Institute of Science and Technology"
              degree="B.Tech., Electronics and Communication Engineering"
              date="Jun 2018–May 2022"
              location="Chennai, India"
              gpa="9.24/10"
              courses="Digital Logic Design, Digital Logic Verification, Linear Integrated Circuits, Verilog, Microprocessors, Hardware Security"
              logo="/srm-logo.png"
            />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 border-t border-border">
          <SectionHeader number="05" eyebrow="PROJECTS" title="WHAT I'VE BUILT" />

          <div className="mt-12">
              <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter projects">
                {projectFilters.map((name) => {
                  const active = projectFilter === name;
                  const count = name === "All" ? projectCategories.length : projectCategories.filter((c) => c.includes(name)).length;
                  return (
                    <button
                      key={name}
                      onClick={() => setProjectFilter(name)}
                      aria-pressed={active}
                      className={`px-4 py-1.5 rounded-full border font-mono text-xs tracking-wider transition-colors cursor-pointer ${active ? "bg-primary accent-solid text-primary-foreground border-transparent" : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"}`}
                    >
                      {name.toUpperCase()} <span className="opacity-60 ml-1">{count}</span>
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {showProject(["Computer Architecture"]) && (
                <GridProjectCard
                  title="Simulator Enhancements for Krittika"
                  subtitle="Georgia Tech"
                  date="Mar–Apr 2024"
                  description="Extended Krittika with 11 new SIMD-based non-linear activation functions (GeLU, Swish, Mish, Sigmoid). Set up RISC-V simulation with Rocket Core, GNU Toolchain, Spike ISA Simulator."
                  plain="Lets hardware designers predict how modern AI models would perform on a custom AI chip before it is built."
                  tags={["RISC-V", "GNU Toolchain", "C", "SIMD Profiling", "Deep Learning Accelerators"]}
                  onReadMore={() => setKrittikaReportOpen(true)}
                  image="/krittika-activations.webp"
                  imagePosition="55% 62%"
                  imageAlt="Plot of the 11 non-linear activation functions added to Krittika, including GELU, Swish, Mish, Sigmoid and tanh, over inputs from -3 to 3"
                />
                )}
                {showProject(["Chip Design"]) && (
                <GridProjectCard
                  title="16×4 SRAM Array design"
                  subtitle="Georgia Tech"
                  date="Oct–Dec 2023"
                  description="Designed 16×4 SRAM array using 6T SRAM cell in Cadence Virtuoso. Array power: 1.2mW at 800mV."
                  plain="A small block of the fast memory found inside every processor, designed at the transistor level and tuned for low power."
                  tags={["Cadence Virtuoso", "SRAM Memory Design", "Analog Circuit Design", "Verilog", "Xilinx Vivado"]}
                  githubUrl="https://github.com/suryaa2902/512-bit-SRAM"
                  image="/sram-architecture.webp"
                  imagePosition="50% 55%"
                  imageAlt="Cadence Virtuoso top-level schematic of the SRAM: precharge, SRAM array, row decoder, bitline driver, column muxes, sense amplifier, and read and write-enable blocks"
                  onReadMore={() => setSramDetailOpen(true)}
                />
                )}
                {showProject(["Computer Architecture"]) && (
                <GridProjectCard
                  title="Multi-core Cache Partitioning"
                  subtitle="Georgia Tech"
                  date="Nov 2022"
                  description="Multi-level cache hierarchy (private L1, shared L2), DRAM model with 16 banks. Up to 30% reduction in average memory access time."
                  plain="Models how multi-core computers share their fastest memory, showing which setups make programs run quicker."
                  tags={["C++", "Cache Architecture", "DRAM Modeling", "Cache Coherency", "Memory Hierarchy"]}
                  githubUrl="https://github.com/suryaa2902/Cache-Partitioning-for-Multi-Level-System"
                  onReadMore={() => setCacheDetailOpen(true)}
                />
                )}
                {showProject(["Computer Architecture"]) && (
                <GridProjectCard
                  title="Superscalar Out-of-Order Pipeline"
                  subtitle="Georgia Tech"
                  date="Oct–Nov 2022"
                  description="Superscalar processor pipeline in C++ with register renaming (RAT + ROB). Average CPI: 1.033 across diverse benchmarks."
                  plain="A software model of how modern processors run several instructions at once, and out of order, to go faster without getting results wrong."
                  tags={["C++", "Computer Architecture", "Tomasulo Algorithm"]}
                  githubUrl="https://github.com/suryaa2902/Out-of-Order-Pipeline-with-In-Order-Commit"
                  onReadMore={() => setOooDetailOpen(true)}
                />
                )}
                {showProject(["Embedded & Software"]) && (
                <GridProjectCard
                  title="I2C Driver for ENS160 Sensor"
                  subtitle="Georgia Tech"
                  date="Oct–Nov 2022"
                  description="C++ I2C driver for SparkFun Qwiic ENS160 air quality sensor; LCD display for AQI, CO2, TVOC."
                  plain="Software that lets a small computer read an air-quality sensor and show live readings on a screen."
                  tags={["C++", "I2C", "Embedded Systems"]}
                  githubUrl="https://github.com/suryaa2902/Cpp-Driver-for-ENS160"
                  image="/ens160-project.webp"
                  imageAlt="Breadboard prototype with the ENS160 air-quality sensor wired to a microcontroller and a round LCD showing AQI, CO2 and TVOC readings"
                />
                )}
                {showProject(["Computer Architecture","Chip Design"]) && (
                <GridProjectCard
                  title="Superscalar Pipeline Branch Prediction"
                  subtitle="Georgia Tech"
                  date="Aug–Sep 2022"
                  description="GShare, Bimodal, Always Taken predictors with Global History Table. 20% reduction in branch mispredictions."
                  plain="Models how processors guess what a program will do next so they never have to wait. Better guesses mean faster chips."
                  tags={["C++", "Branch Prediction", "Computer Architecture", "Verilog", "Xilinx Vivado", "RTL"]}
                  githubUrl="https://github.com/suryaa2902/5-Stage-Superscalar-Pipeline"
                  githubUrl2="https://github.com/suryaa2902/Superscalar-Pipeline-in-Verilog"
                  onReadMore={() => setPipelineDetailOpen(true)}
                />
                )}
                {showProject(["Embedded & Software"]) && (
                <GridProjectCard
                  title="Pacman"
                  subtitle="Georgia Tech"
                  date="Sep 2022"
                  description="Faithful recreation of the classic Pacman arcade game built in C++. Features ghost AI, collision detection, score tracking, and all classic game mechanics."
                  plain="A fully playable game built from scratch, showing core programming skills like real-time logic and simple game AI."
                  tags={["C++", "Game Development", "SFML"]}
                  githubUrl="https://github.com/suryaa2902/Pacman"
                  image="/pacman-project.png"
                  imagePosition="50% 14%"
                  imageAlt="Screenshot of the C++ Pacman game: the blue maze with pellets, Pacman and four ghosts, with score and lives at the bottom"
                />
                )}
              </div>
          </div>
        </section>

        <section id="skills" className="py-24 border-t border-border">
          <SectionHeader number="06" eyebrow="SKILLS" title="WHAT I WORK WITH" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <SkillCategory 
              title="Programming" 
              icon={<Code className="text-primary w-5 h-5" />}
              skills={["C", "C++", "Verilog", "SystemVerilog", "Assembly Language", "TCL", "SQL", "Python"]}
            />
            <SkillCategory 
              title="Embedded & Hardware" 
              icon={<Cpu className="text-primary w-5 h-5" />}
              skills={["Jetson Nano", "LPC1768", "Arduino", "Raspberry Pi", "ESP8266", "ENS160", "I2C", "SPI", "UART"]}
            />
            <SkillCategory 
              title="Robotics & Autonomy" 
              icon={<Bot className="text-primary w-5 h-5" />}
              skills={["Sensor Fusion", "Path Planning", "PID Control", "Object Detection", "Autonomous Navigation", "Robot Operating System (ROS)"]}
            />
            <SkillCategory 
              title="Tools & Tech" 
              icon={<Terminal className="text-primary w-5 h-5" />}
              skills={["Git", "VS Code", "Linux", "Cadence Virtuoso", "Xilinx Vivado"]}
            />
            <SkillCategory
              title="Communication & Leadership"
              icon={<Users className="text-primary w-5 h-5" />}
              skills={["Technical Presentations", "Cross-functional Collaboration", "Team Leadership", "Recruiting", "Event Management", "Community Building"]}
              className="md:col-span-2"
            />
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="py-24 border-t border-border">
          <SectionHeader number="07" eyebrow="PUBLICATIONS" title="WHAT I'VE PUBLISHED" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 border border-border bg-card rounded-sm"
          >
            <h3 className="text-xl font-bold mb-2">Ultrasound Image Analysis of Carotid Artery</h3>
            <p className="text-muted-foreground mb-4 font-mono text-sm">IEEE International Conference of Computing and Communication Technologies (ICCCT), 2025</p>
            <p className="text-sm text-muted-foreground mb-4">
              <span className="text-foreground">Authors:</span> S S Suryaa, Srinivas Raman S, Ajay Prakash K, Dr. S. Latha, Dr. P. Muthu
            </p>
            <p className="text-sm text-foreground/80 leading-relaxed mb-6">
              <span className="text-[10px] font-mono text-primary accent-solid tracking-wider mr-2">IN PLAIN TERMS</span>
              Uses image-processing techniques to pick out the artery wall in ultrasound scans of the neck, the first step toward measuring its thickness, an early warning sign of stroke risk.
            </p>
            <a 
              href="https://ieeexplore.ieee.org/document/11019420" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
            >
              <ExternalLink className="w-4 h-4" /> VIEW DOCUMENT
            </a>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 border-t border-border text-center">
          <p className="font-mono text-sm tracking-[0.25em] text-primary accent-solid mx-auto mb-5">CONTACT</p>
          <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6">Let's connect.</h2>
          <p className="font-sans text-lg md:text-xl text-muted-foreground mb-6">
            Got a question, an opportunity, or just want to say hello? Drop a message.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-sans text-foreground/90 mb-12">
            <a href="tel:+14708833236" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-5 h-5" /> +1 470 883 3236
            </a>
            <a href="mailto:suryaa29ss@gmail.com" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-5 h-5" /> suryaa29ss@gmail.com
            </a>
          </div>
          <div className="max-w-2xl mx-auto text-left bg-card border border-border rounded-sm p-6">
            <ContactForm />
          </div>

          <div className="flex items-center justify-center gap-4 mt-12 mb-6">
            <span className="h-px w-16 md:w-28 bg-border" />
            <span className="font-sans text-muted-foreground">or reach out directly</span>
            <span className="h-px w-16 md:w-28 bg-border" />
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/suryaa29ss", icon: Linkedin, external: true },
              { label: "GitHub", href: "https://github.com/suryaa2902", icon: Github, external: true },
              { label: "Email", href: "mailto:suryaa29ss@gmail.com", icon: Mail, external: false },
            ].map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-border bg-card/40 font-sans font-semibold text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Icon className="w-5 h-5" /> {label}
              </a>
            ))}
          </div>
        </section>

      </main>
      
      <footer className="border-t border-border bg-card mt-0 relative z-10">
        <div className="container mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            {/* Brand */}
            <div>
              <img src="/logo.svg" alt="Suryaa Senthilkumar Shanthi logo" className="w-12 h-12 mb-3 opacity-90" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Robotics Systems Engineer building autonomous systems that move through the world with precision and purpose.
              </p>
            </div>

            {/* Quick Nav */}
            <div>
              <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// NAVIGATE</p>
              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                {(["about", "experience", "talks", "education", "projects", "skills", "contact"] as const).map((id) => (
                  <button
                    key={id}
                    onClick={() => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" }); }}
                    className="text-sm text-muted-foreground hover:text-primary font-mono text-left transition-colors"
                  >
                    {id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="font-mono text-xs text-muted-foreground">
              © {new Date().getFullYear()} SURYAA SENTHILKUMAR SHANTHI
            </p>
          </div>
        </div>
      </footer>

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <RobolabsDetailModal open={robolabsDetailOpen} onClose={() => setRobolabsDetailOpen(false)} />
      <OOODetailModal open={oooDetailOpen} onClose={() => setOooDetailOpen(false)} />
      <KrittikaReportModal open={krittikaReportOpen} onClose={() => setKrittikaReportOpen(false)} />
      <SRAMDetailModal open={sramDetailOpen} onClose={() => setSramDetailOpen(false)} />
      <CacheDetailModal open={cacheDetailOpen} onClose={() => setCacheDetailOpen(false)} />
      <PipelineDetailModal open={pipelineDetailOpen} onClose={() => setPipelineDetailOpen(false)} />
    </div>
  );
}

// Round profile photo with contact links arranged on an arc around its left side
const heroLinks = [
  { label: "Call", href: "tel:+14708833236", icon: Phone, external: false },
  { label: "Email", href: "mailto:suryaa29ss@gmail.com", icon: Mail, external: false },
  { label: "LinkedIn", href: "https://linkedin.com/in/suryaa29ss", icon: Linkedin, external: true },
  { label: "GitHub", href: "https://github.com/suryaa2902", icon: Github, external: true },
];

function HeroPhoto() {
  // Angles in degrees around the photo centre (180 = directly left, 90 = straight down)
  const angles = [184, 160, 136, 112];
  const iconClass =
    "flex items-center justify-center rounded-full bg-card/80 border border-border text-muted-foreground hover:text-primary hover:border-primary/60 hover:shadow-[0_0_18px_rgba(250,204,21,0.25)] transition-all backdrop-blur-sm";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="flex flex-col items-center sm:pl-[7vw] shrink-0"
    >
      <div className="relative w-56 h-56 sm:w-[27vw] sm:h-[27vw] sm:max-w-[520px] sm:max-h-[520px] shrink-0">
        <div className="absolute -inset-1.5 rounded-full bg-[image:var(--brand-gradient-diag)] opacity-80" />
        <img
          src={avatarImage}
          alt="Suryaa Senthilkumar Shanthi"
          className="relative w-full h-full rounded-full object-cover object-[50%_34%] border-4 border-background"
        />

        {/* Arc of icons: desktop only */}
        {heroLinks.map(({ label, href, icon: Icon, external }, i) => {
          const rad = (angles[i] * Math.PI) / 180;
          const r = 66.7; // % of the photo's radius, measured from its centre
          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${iconClass} absolute hidden sm:flex w-[13%] h-[13%] min-w-10 min-h-10 -translate-x-1/2 -translate-y-1/2`}
              style={{ left: `${50 + r * Math.cos(rad)}%`, top: `${50 + r * Math.sin(rad)}%` }}
            >
              <Icon className="w-[38%] h-[38%] min-w-4 min-h-4" />
            </a>
          );
        })}
      </div>

      {/* Row of icons under the photo on smaller screens */}
      <div className="flex gap-4 mt-6 sm:hidden">
        {heroLinks.map(({ label, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${iconClass} w-12 h-12`}
          >
            <Icon className="w-5 h-5" />
          </a>
        ))}
      </div>
    </motion.div>
  );
}

// Messages are delivered by Web3Forms (free). Put the access key in VITE_WEB3FORMS_KEY;
// without it the form falls back to opening the visitor's email app with the message filled in.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const inputClass = "w-full bg-background border border-border px-3 py-2 focus:outline-none focus:border-primary transition-colors text-sm rounded-sm";
  const labelClass = "text-xs font-mono text-muted-foreground";

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // hidden field only bots fill in
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    if (!WEB3FORMS_KEY) {
      const body = encodeURIComponent(message + "\n\n" + name + " (" + email + ")");
      window.location.href = "mailto:suryaa29ss@gmail.com?subject=" + encodeURIComponent("Portfolio message from " + name) + "&body=" + body;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Portfolio message from " + name,
          from_name: "Portfolio contact form",
          name, email, message,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-10">
        <p className="text-lg text-foreground font-semibold mb-2">Message sent. Thank you!</p>
        <p className="text-sm text-muted-foreground mb-6">I'll get back to you soon.</p>
        <button onClick={() => setStatus("idle")} className="text-xs font-mono text-primary accent-solid border border-primary/30 hover:border-primary/60 px-3 py-1.5 rounded-sm">SEND ANOTHER</button>
      </div>
    );
  }

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className={compact ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 gap-3"}>
        <div className="space-y-1">
          <label htmlFor={compact ? "cm-name" : "cs-name"} className={labelClass}>NAME</label>
          <input id={compact ? "cm-name" : "cs-name"} name="name" type="text" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div className="space-y-1">
          <label htmlFor={compact ? "cm-email" : "cs-email"} className={labelClass}>EMAIL</label>
          <input id={compact ? "cm-email" : "cs-email"} name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
        </div>
      </div>
      <div className="space-y-1">
        <label htmlFor={compact ? "cm-message" : "cs-message"} className={labelClass}>MESSAGE</label>
        <textarea id={compact ? "cm-message" : "cs-message"} name="message" required rows={compact ? 3 : 6} className={inputClass + " resize-none"} placeholder="What would you like to talk about?" />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please email me directly at suryaa29ss@gmail.com.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-primary text-primary-foreground py-2.5 font-mono font-bold hover:bg-primary/90 transition-colors text-sm rounded-sm disabled:opacity-60 cursor-pointer"
      >
        {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
      </button>
    </form>
  );
}

function ChevronRightIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function SectionHeader({ title, eyebrow, number }: { title: string; eyebrow?: string; number?: string }) {
  return (
    <>
    {eyebrow && <p className="font-mono text-sm tracking-[0.25em] text-primary accent-solid mb-3">{eyebrow}</p>}
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-2xl md:text-3xl font-bold font-mono tracking-tight text-foreground">
        <span className="text-primary mr-2">{"//"}</span>{title.replace(/_/g, " ")}
      </h2>
      <div className="h-px bg-border flex-grow"></div>
      {/* Zero-height box so the big number never makes the heading row taller */}
      {number && <span aria-hidden="true" className="h-0 flex items-center font-mono font-bold text-[96px] md:text-[144px] leading-none text-primary/20 tabular-nums pointer-events-none select-none">{number}</span>}
    </div>
    </>
  );
}

interface Role {
  title: string;
  date: string;
  bullets: string[];
  skills: string[];
  photos?: { src?: string; caption: string }[];
}

function CompanyGroup({ company, location, roles, onReadMore }: { company: string; location: string; roles: Role[]; onReadMore?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors duration-300"
    >
      {/* Company dot */}
      <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary accent-solid border-2 border-background"></div>

      {/* Company header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-foreground tracking-tight">{company}</h3>
        <p className="text-sm font-mono text-muted-foreground mt-1">{location}</p>
      </div>

      {/* Roles */}
      <div className="space-y-8">
        {roles.map((role, i) => (
          <div key={i} className="relative pl-5 border-l border-border/50">
            <div className="absolute -left-[5px] top-[6px] w-2 h-2 rounded-full bg-muted-foreground border border-background"></div>
            <div className="mb-3">
              <p className="text-base font-semibold text-foreground">{role.title}</p>
              <p className="text-xs font-mono text-primary accent-solid mt-0.5">{role.date}</p>
            </div>
            <ul className="space-y-2 mb-4">
              {role.bullets.map((bullet, j) => (
                <li key={j} className="text-sm text-muted-foreground flex gap-2">
                  <span className="text-primary accent-solid mt-1 shrink-0">›</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            {role.photos && (
              <div className={`grid gap-3 mb-4 ${role.photos.length === 1 ? "grid-cols-1 max-w-xl" : "grid-cols-1 sm:grid-cols-3"}`}>
                {role.photos.map((photo, p) => (
                  <figure key={p} className="space-y-1.5">
                    {photo.src ? (
                      <img src={photo.src} alt={photo.caption} loading="lazy" className="aspect-[4/3] w-full object-cover rounded-sm border border-border" />
                    ) : (
                      <div className="aspect-[4/3] w-full rounded-sm border border-dashed border-border bg-muted/20 flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-muted-foreground/50" />
                      </div>
                    )}
                    <figcaption className="text-xs font-mono text-muted-foreground">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {role.skills.map((skill, k) => (
                <span key={k} className="px-2 py-1 text-xs font-mono border border-border bg-background text-muted-foreground rounded-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {onReadMore && (
        <button
          onClick={onReadMore}
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono text-primary accent-solid hover:text-primary/80 transition-colors border border-primary/30 hover:border-primary/60 px-3 py-1.5 rounded-sm"
        >
          READ MORE <span className="text-primary/60">→</span>
        </button>
      )}
    </motion.div>
  );
}

function EducationCard({ school, degree, date, location, gpa, courses, logo }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 border border-border bg-card hover:border-primary/50 transition-colors rounded-sm"
    >
      <div className="flex items-start justify-between gap-4 mb-1">
        <h3 className="text-lg font-bold leading-tight">{school}</h3>
        {logo && (
          <div className="shrink-0 w-20 h-12 rounded-sm bg-white flex items-center justify-center p-1.5 border border-border/40 overflow-hidden">
            <img src={logo} alt={school + " logo"} className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      <p className="text-primary accent-solid font-mono text-sm mb-4">{degree}</p>
      
      <div className="flex flex-col gap-1 text-sm font-mono text-muted-foreground mb-6">
        <span>{date} | {location}</span>
        <span>GPA: <span className="text-foreground">{gpa}</span></span>
      </div>
      
      <div>
        <p className="text-xs font-mono text-muted-foreground mb-2 border-b border-border pb-1">RELEVANT COURSEWORK</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{courses}</p>
      </div>
    </motion.div>
  );
}

function SkillCategory({ title, icon, skills, className = "" }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`p-6 border border-border bg-card rounded-sm ${className}`}
    >
      <div className="flex items-center gap-3 mb-6">
        {icon}
        <h3 className="text-lg font-bold font-mono">{title}</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {skills.map((skill: string, i: number) => (
          <span 
            key={i} 
            className="px-3 py-1.5 text-xs font-mono bg-background border border-border hover:border-primary text-foreground transition-colors cursor-default rounded-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function GridProjectCard({ title, subtitle, date, description, plain, tags, githubUrl, githubUrl2, inProgress, onReadMore, image, imageAlt, imagePosition }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group flex flex-col border rounded-sm p-5 transition-colors duration-300 min-h-[220px] ${inProgress ? "border-primary/40 bg-primary/5" : "border-border bg-card hover:border-primary/40"}`}
    >
      {image && (
        <a href={image} target="_blank" rel="noopener noreferrer" className="block -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-sm border-b border-border" title="Open full photo">
          <img src={image} alt={imageAlt || title} loading="lazy" style={imagePosition ? { objectPosition: imagePosition } : undefined} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </a>
      )}
      <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-tight">{title}</h3>
          {inProgress && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 shrink-0">IN PROGRESS</span>
          )}
        </div>
        <span className="text-xs font-mono text-primary accent-solid shrink-0">{date}</span>
      </div>
      <p className="text-xs text-muted-foreground font-mono mb-2">{subtitle}</p>
      <div className="flex-1">
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        {plain && (
          <p className="text-sm text-foreground/80 leading-relaxed mt-3">
            <span className="text-[10px] font-mono text-primary accent-solid tracking-wider mr-2">IN PLAIN TERMS</span>
            {plain}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-3 border-t border-border">
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          {tags.map((tag: string, i: number) => (
            <span key={i} className="text-xs font-mono text-muted-foreground">#{tag}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {onReadMore && (
            <button
              onClick={onReadMore}
              className="inline-flex items-center gap-1 text-xs font-mono text-primary accent-solid hover:text-primary/80 transition-colors border border-primary/30 hover:border-primary/60 px-2 py-0.5 rounded-sm"
            >
              READ MORE →
            </button>
          )}
          {githubUrl && !githubUrl2 && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-2 py-0.5">
              <Github className="w-3 h-3" />
              SOURCE
            </a>
          )}
          {githubUrl && githubUrl2 && (
            <div className="flex items-center gap-2">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-2 py-0.5">
                <Github className="w-3 h-3" />C++
              </a>
              <a href={githubUrl2} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-2 py-0.5">
                <Github className="w-3 h-3" />VERILOG
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ title, subtitle, date, description, tags, githubUrl, githubUrl2, inProgress, last, onReadMore }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`relative pl-10 group ${last ? "pb-0" : "pb-8"}`}
    >
      {/* Timeline dot */}
      <div className={`absolute left-0 top-2 w-6 h-6 rounded-full border-2 flex items-center justify-center -translate-x-1/2 bg-background transition-colors duration-300 z-10 ${inProgress ? "border-primary" : "border-border group-hover:border-primary"}`}>
        <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${inProgress ? "bg-primary animate-pulse" : "bg-muted group-hover:bg-primary"}`} />
      </div>

      {/* Card */}
      <div className={`border rounded-sm p-5 transition-colors duration-300 ${inProgress ? "border-primary/40 bg-primary/5" : "border-border bg-card group-hover:border-primary/40"}`}>
        <div className="flex items-start justify-between gap-4 mb-1 flex-wrap">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{title}</h3>
            {inProgress && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">IN PROGRESS</span>
            )}
          </div>
          <span className="text-xs font-mono text-primary accent-solid shrink-0">{date}</span>
        </div>
        <p className="text-xs text-muted-foreground font-mono mb-3">{subtitle}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag: string, i: number) => (
              <span key={i} className="text-xs font-mono text-muted-foreground">#{tag}</span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {onReadMore && (
              <button
                onClick={onReadMore}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-primary accent-solid hover:text-primary/80 transition-colors shrink-0 border border-primary/30 hover:border-primary/60 px-2 py-1 rounded-sm"
              >
                READ MORE →
              </button>
            )}
            {githubUrl && !githubUrl2 && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors shrink-0">
                <Github className="w-3.5 h-3.5" />
                VIEW SOURCE
              </a>
            )}
            {githubUrl && githubUrl2 && (
              <div className="flex items-center gap-2">
                <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors shrink-0">
                  <Github className="w-3.5 h-3.5" />
                  C++
                </a>
                <span className="text-border text-xs">|</span>
                <a href={githubUrl2} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors shrink-0">
                  <Github className="w-3.5 h-3.5" />
                  VERILOG
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function RobolabsDetailModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) { document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; }
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  const metrics = [
    { label: "CODEBASE", value: "7,900+", unit: "lines" },
    { label: "SOURCE MODULES", value: "35", unit: "modules" },
    { label: "SENSORS FUSED", value: "5", unit: "sensors" },
    { label: "CONTROL LOOP", value: "15", unit: "Hz" },
    { label: "VISION PIPELINE", value: "15", unit: "Hz" },
    { label: "PATH REPLANNING", value: "<100", unit: "ms" },
    { label: "POSITION TOLERANCE", value: "<3", unit: "cm" },
  ];

  const stack = ["C++ · Full System", "Raspberry Pi 5", "YOLO Object Detection", "Extended Kalman Filter", "A* Path Planning", "Pure Pursuit", "PID Control", "CRC32 Serial Protocol", "Multithreading"];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="relative z-10 w-full max-w-2xl h-full bg-card border-l border-primary/20 flex flex-col overflow-hidden"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" />

            {/* Header */}
            <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary accent-solid animate-pulse" />
                <span className="font-mono text-xs text-primary tracking-widest">ROBOLABS DETAIL</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {["AUTONOMOUS SYSTEMS", "SENSOR FUSION", "PATH PLANNING", "EMBEDDED C++", "COMPUTER VISION", "REAL TIME CONTROL"].map(t => (
                  <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{t}</span>
                ))}
              </div>

              {/* Title */}
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">Robotics Systems Engineer</h2>
                <p className="font-mono text-xs text-primary accent-solid">Robolabs, LLC · Dublin, CA · May 2025–Present</p>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-4 gap-2">
                {metrics.map(({ label, value, unit }) => (
                  <div key={label} className="bg-background border border-border rounded-sm p-3">
                    <p className="text-[9px] font-mono text-muted-foreground mb-1 leading-tight">{label}</p>
                    <p className="text-lg font-bold text-primary leading-none">{value}</p>
                    <p className="text-[10px] font-mono text-muted-foreground">{unit}</p>
                  </div>
                ))}
              </div>

              {/* Architecture diagram */}
              <div className="bg-background border border-border rounded-sm p-4">
                <p className="text-[10px] font-mono text-muted-foreground mb-3">// SYSTEM ARCHITECTURE</p>
                <div className="font-mono text-xs text-muted-foreground space-y-1">
                  <p className="text-center text-muted-foreground/50 mb-2">Serial (CRC32)</p>
                  <div className="flex items-start justify-center gap-6">
                    <div className="border border-border/60 rounded-sm p-2.5 text-center min-w-[130px]">
                      <p className="text-foreground text-[11px] font-semibold mb-1">Raspberry Pi 5</p>
                      <p className="text-[10px] text-primary">YOLO Detection</p>
                      <p className="text-[10px] text-muted-foreground">~15 Hz · 6 targets</p>
                    </div>
                    <div className="flex items-center self-center text-primary text-lg">→</div>
                    <div className="border border-primary/30 rounded-sm p-2.5 text-center min-w-[150px]">
                      <p className="text-foreground text-[11px] font-semibold mb-1">ARM Embedded Controller</p>
                      <p className="text-[10px] text-primary">EKF · A* · PID · FSMs</p>
                      <p className="text-[10px] text-muted-foreground">15 Hz control loop</p>
                    </div>
                  </div>
                  <div className="flex justify-end pr-8 mt-1">
                    <div className="text-center">
                      <p className="text-muted-foreground/50 text-[10px]">↓ Wireless</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Partner Robot Node</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sections */}
              {[
                {
                  title: "Overview",
                  body: "Developed and deployed an autonomous navigation stack for Autonomous Mobile Robots (AMRs) at Robolabs. The AMR's Extended Kalman Filter fuses data from onboard navigation sensors, an IMU, and wheel odometry to produce a robust state estimate, while a binocular camera handles live perception of the field. A* path planning computes optimal routes in real time, while a PID controller executes closed-loop motor commands at 15 Hz with <3 cm position tolerance."
                },
              ].map(({ title, body }) => (
                <div key={title}>
                  <p className="text-xs font-mono text-primary mb-2">// {title.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}

              {/* Navigation Stack: A* and Pure Pursuit */}
              <div>
                <p className="text-xs font-mono text-primary mb-2">// NAVIGATION STACK</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Think of the robot as a person trying to walk across a busy room to grab something on the other side. There are tables, chairs, and walls in the way. Before they even take a single step, they need to figure out a route. That's what A* does. And once they have that route, they need to actually walk it smoothly without bumping into anything. That's what Pure Pursuit does. One plans, the other drives.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">HOW A* FIGURES OUT THE ROUTE</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The first thing A* does is lay an invisible checkerboard over the entire field. Every square on that checkerboard is either safe to drive through or it isn't. Obstacles of different shapes and sizes get marked as off limits. The robot's own body size is also accounted for, so the boundaries of every obstacle are puffed outward a little to make sure the robot's center never gets too close.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Once the grid is ready, A* starts at the robot's current square and begins exploring. It looks at all eight neighbors around it: the squares to the left, right, above, below, and all four diagonals. For each neighbor it calculates a score made of two parts. The first part is how far the robot has already traveled to reach that square. The second part is a straight line guess of how far that square still is from the goal. Adding those two together gives a total score, and A* always picks the square with the lowest total score to explore next.
                </p>

                <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm mb-4">
                  <p className="text-sm text-muted-foreground italic leading-relaxed">
                    "By always choosing the most promising square rather than blindly expanding in every direction, A* finds the shortest path without wasting time on dead ends."
                  </p>
                </blockquote>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Every square that gets explored remembers which square it came from, like leaving a trail of arrows pointing backward. When A* finally reaches the goal square, it follows those arrows all the way back to the start to reconstruct the full route, then flips it so it reads from start to finish.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The raw path that comes out of A* is a bit ugly though. Because movement is locked to eight directions on a grid, the path looks like a staircase with sharp 45 and 90 degree corners. To fix this, the path gets smoothed out multiple times by nudging each point slightly toward the average of its two neighbors. Do that enough times and the sharp corners melt into gentle curves. After smoothing, the handful of waypoints gets filled in with densely spaced points every inch or so, giving the robot a very detailed line to follow.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">HOW PURE PURSUIT ACTUALLY DRIVES THE ROBOT</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Now the robot has a smooth, dense list of points stretching from where it is to where it needs to go. Pure Pursuit takes over from here.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The robot draws an invisible circle around itself. The radius of that circle is called the lookahead distance, and it grows slightly when the robot moves faster, similar to how a driver naturally looks further down the road at highway speed versus in a parking lot. Pure Pursuit finds where that circle crosses the path ahead and calls that the lookahead point, the immediate target the robot steers toward.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  To figure out how to steer, the robot takes the lookahead point and translates it from world coordinates into its own perspective. It asks how far that point is directly in front of it and how far it is to the left or right. The sideways offset tells it how sharply to turn. A big sideways offset means a tight curve is needed. A small one means it's nearly going straight. This gets converted into a curvature value, which then gets split into different speeds for the left and right wheels. To turn right, the left wheels spin faster and the right wheels spin slower. That difference in wheel speed is what steers the robot. The bigger the curvature, the bigger the speed difference.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Before the robot starts moving it first spins in place to face roughly toward the path ahead. Then it gently ramps up speed rather than slamming to full throttle, and when it gets close to the destination it gradually brakes to a smooth stop. If extra precision is needed at the end, it can switch to a PID controller to nail the exact final position.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">HOW THE TWO CONNECT</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  A* and Pure Pursuit are two stages of the same pipeline. A* runs first and produces the path, a list of coordinates from where the robot is to where it needs to go, laid out to avoid every obstacle on the field. Pure Pursuit runs second and consumes that path, chasing a moving target point along it every 20 milliseconds until the robot arrives.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Without A*, the robot would have no path to follow and Pure Pursuit would have nothing to chase. Without Pure Pursuit, the path would just be a list of numbers sitting in memory with no one acting on it. A* is the brain that plans the trip, and Pure Pursuit is the body that actually makes the drive.
                </p>
              </div>

              {/* Sections continued */}
              {[
                {
                  title: "Sensor Fusion",
                  body: "An Extended Kalman Filter fuses 5 sensor streams: 2 navigation sensors (for interference-free heading), 1 IMU, and 2 wheel odometry sensors. This dual-sensor heading approach was chosen over a magnetometer due to motor and chassis EMI, providing a clean vector-based heading estimate with no additional hardware."
                },
              ].map(({ title, body }) => (
                <div key={title}>
                  <p className="text-xs font-mono text-primary mb-2">// {title.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}

              <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  "The dual navigation sensor heading solution was the most unconventional decision on the project. A magnetometer is the standard approach for heading without motion, but magnetic interference from motors and metal chassis makes it unreliable in practice. Mounting two sensors at a precisely measured offset turns the vector between their position readings into a clean, interference-free heading estimate with no additional hardware."
                </p>
              </blockquote>

              {/* Pose Estimation and Localization (EKF) */}
              <div>
                <p className="text-xs font-mono text-primary mb-2">// POSE ESTIMATION AND LOCALIZATION (EKF)</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The AMR needs to know where it is at all times. It draws on three sources: wheel encoders for odometry, an IMU for heading, and dual navigation sensors for absolute position. None of them are perfect on their own. Odometry drifts over time, and navigation sensor readings can bounce off nearby walls and report the wrong location. The Extended Kalman Filter is what combines all three into the best possible position estimate at any given moment.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "UPDATE RATE", value: "10 ms" },
                    { label: "INIT QUALITY", value: "≥ 99" },
                    { label: "UPDATE QUALITY", value: "≥ 97" },
                    { label: "JUMP REJECT", value: "3 cm" },
                    { label: "OUTLIER REJECT", value: "10 cm" },
                    { label: "WALL / SINGLE SENSOR", value: "15x / 10x σ" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background border border-border rounded-sm p-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-1">{label}</p>
                      <p className="text-sm font-bold font-mono text-foreground">{value}</p>
                    </div>
                  ))}
                </div>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">INITIALIZATION</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  On startup the AMR has no idea where it is. The filter begins with a rough guess of (0, 0) and sets its confidence matrix P to 10000, effectively saying it knows nothing. Before doing anything else, it waits for both navigation sensors to report a signal quality of 99 or higher, averages their readings, and treats that as the true starting position, with the IMU heading synced to match. P is then reset to a small value that reflects this new confidence.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">PREDICT STEP</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  From there the filter runs every 10 milliseconds in two steps. The first is prediction: the wheel encoders report how far the AMR moved in x and y, and the IMU reports how much it rotated, and both are added directly to the current estimate. This is dead reckoning, essentially closing your eyes and counting your steps. Because odometry is imperfect, P grows slightly every cycle to reflect the uncertainty building up. Heading works differently: the IMU is treated as fully authoritative, so the heading in the state is simply overwritten with the raw IMU reading each cycle rather than filtered.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">UPDATE STEP</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The second step folds in a navigation sensor reading, and each sensor is processed independently. A reading only survives if it passes several checks: quality below 97 is ignored outright, a jump of more than 3 cm since the last cycle is treated as signal bounce and ignored, and a reading more than 10 cm from the current estimate is treated as an outlier and ignored. Near a wall, navigation sensor uncertainty is inflated 15 times over to account for reflections, and if only one sensor is reporting, uncertainty is inflated 10 times over since there is no second reading to cross check against.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">THE KALMAN GAIN</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  A reading that survives those checks is folded in through the Kalman Gain, <span className="text-foreground font-mono">K = P / (P + σ²)</span>, which is the core of the whole system. Sigma is the navigation sensor uncertainty, and it dominates the result: an untrustworthy reading with a large sigma collapses K toward zero and barely moves the state, while a trustworthy reading with a small sigma makes K meaningful. P then decides how large the correction is. A lost AMR with a large P gets pulled heavily toward the new reading, while a confident AMR with a small P only gets nudged slightly to correct for accumulated drift. After each correction P shrinks, since the reading provided new information and the AMR is now more certain of its position. Both navigation sensors go through this every cycle, so a good cycle corrects the state twice.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">OUTPUT</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The result, x, y, and heading, is handed to Pure Pursuit every cycle, which uses it to steer the AMR along its planned path.
                </p>
              </div>

              <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  "The advantage over something simpler, like averaging every sensor equally, is that the filter is dynamic. It does not treat a navigation sensor reading near a wall the same as one in open space, and it does not trust a jumping signal the same as a stable one. Every 10 milliseconds it re-evaluates how much to trust each sensor and adjusts automatically, with no manual switching required."
                </p>
              </blockquote>

              {/* Sections continued */}
              {[
                {
                  title: "Vision Pipeline",
                  body: "YOLOv8 runs on the Raspberry Pi 5 at ~15 Hz, detecting up to 6 targets per frame. Bounding box centroids are projected into world coordinates using camera intrinsics and navigation sensor altitude, then serialized over CRC32-validated serial packets to the ARM controller for target approach sequencing."
                },
                {
                  title: "Communication",
                  body: "A custom CRC32-protected serial protocol (UART) links the Raspberry Pi to the ARM embedded controller. Multi-threaded design decouples vision inference, state estimation, and actuation to avoid pipeline stalls. End-to-end system latency reduced by roughly 40% vs. prior single-threaded architecture."
                },
              ].map(({ title, body }) => (
                <div key={title}>
                  <p className="text-xs font-mono text-primary mb-2">// {title.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}

              {/* CRC32 Error Detection */}
              <div>
                <p className="text-xs font-mono text-primary mb-2">// CRC32 ERROR DETECTION</p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">THE PROBLEM</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The Raspberry Pi sends vision data to the ARM embedded controller over a physical serial wire, and that wire runs through the same chassis as the drive motors and other switching electronics. Every one of those components throws off electromagnetic interference when it switches on or off, and that interference can induce small voltage spikes on nearby wires. A spike at the wrong moment flips a bit, a zero becomes a one, and the AMR ends up trying to navigate toward coordinates that were never actually sent. The serial link itself has no built in protection against this. Bytes just arrive and get accepted, so without a way to verify the data, corruption would go unnoticed until the AMR acted on it.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">HOW IT WORKS</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  CRC32 treats the payload as one large binary number and divides it by a fixed polynomial (0x04C11DB7, the same one used in Ethernet frames, ZIP archives, and PNG files). The sender runs the payload through that division and appends the 4 byte remainder to the packet. The receiver repeats the same calculation on the same bytes and compares its own result to the one that arrived. A match means the data is intact, and any difference, even a single flipped bit, means the packet gets thrown away and the system just waits for the next one. The lookup table the algorithm needs is generated the first time communication starts rather than hardcoded ahead of time, so it only costs memory once the link is actually in use.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">WHY NOT SOMETHING SIMPLER</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  A basic byte sum would catch a single flipped bit, but it has an obvious blind spot: if one bit flips from one to zero somewhere and another flips from zero to one somewhere else, the sum comes out identical and the corruption disappears. A plain XOR has the same weakness. CRC32 does not, because its polynomial structure makes almost any combination of errors, including bursts of consecutive corrupted bits, produce a different result. The odds of a corrupted packet slipping through undetected work out to roughly one in four billion, which is not a risk worth worrying about over the length of a run.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">A LIGHTER VERSION FOR THE ROBOT TO ROBOT LINK</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The link between partner AMRs uses a shorter 16 bit version of the same idea, on purpose. That connection runs over a dedicated radio band in a far cleaner electrical environment than a wire sitting next to motor controllers, so the error rate is naturally lower and the lighter checksum is enough. The payoff is a smaller packet, which matters when position updates are going back and forth ten times a second for the whole run.
                </p>
              </div>

              {/* CRC32 diagram */}
              <div className="bg-background border border-border rounded-sm p-4">
                <p className="text-[10px] font-mono text-muted-foreground mb-3">// HOW A PACKET GETS CHECKED</p>
                <div className="font-mono text-xs text-muted-foreground space-y-1 text-center">
                  <p>Data: 0xAA, 0x55, 0xCC, 0x33, payload...</p>
                  <p className="text-primary">↓ polynomial division</p>
                  <p className="text-foreground">CRC32 checksum → appended to packet</p>
                </div>
              </div>

              {/* Thread Safety / Mutex Protection */}
              <div>
                <p className="text-xs font-mono text-primary mb-2">// THREAD SAFETY (MUTEX PROTECTION)</p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">THE PROBLEM</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  The embedded controller runs a real time OS with several threads active at once: a sensor fusion loop refreshing on its own timer, the autonomous driving routine, the high priority vision data receiver, and a display loop. All of them can touch the same position data. If the fusion thread is halfway through updating that data, say it has written the new x coordinate but not yet the new y, and the driving thread reads position at that exact moment, it gets a mix of new and old values that never actually corresponded to a real point in time. The AMR ends up steering toward a phantom position, and there is no error message, just quietly wrong numbers driving quietly wrong decisions.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">HOW IT WORKS</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  A mutex, short for mutual exclusion, is a lock. Any thread that wants to read or write the shared position data has to acquire the lock first, and if another thread already holds it, the requesting thread waits its turn. The fusion thread grabs the lock, reads both sensors, computes a confidence weighted average, updates velocity from the change since the last cycle, and only releases the lock once all of that is done. Anything else that needs the current position, whether that is the navigation logic or the display, has to wait for the lock to free up, which guarantees it always reads a complete, self consistent snapshot rather than a jumbled mix of two different update cycles.
                </p>

                <p className="text-[10px] font-mono text-muted-foreground tracking-widest mb-2">WHAT HAPPENS WITHOUT IT</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Without the lock, the two threads operate on the same memory with no coordination, and the scheduler has no concept of data consistency. A thread can get interrupted mid write at any point, and whichever thread reads next gets whatever partial state happens to be sitting there. The result is nondeterministic. It might work fine for a while and then fail without warning, and worse, these bugs depend on exact timing that shifts with processor load, so they rarely show up in testing and can appear for the first time when it matters most. The mutex does not just make failures less likely, it removes the entire class of problem.
                </p>
              </div>

              <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  "CRC32 and mutex protection guard two different edges of the same problem. CRC32 protects data on its way in, across the physical wire from the outside world. The mutex protects data once it is inside, as it moves between threads running concurrently on the same controller. Between the two, the system can trust its data at every stage, from the moment it lands off the wire to the moment it gets used to make a navigation decision."
                </p>
              </blockquote>

              {/* Stack */}
              <div>
                <p className="text-[10px] font-mono text-muted-foreground mb-3">// STACK</p>
                <div className="flex flex-wrap gap-2">
                  {stack.map(s => (
                    <span key={s} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{s}</span>
                  ))}
                </div>
              </div>

              <div className="pb-4" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CVModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(250,204,21,0.05) 0%, rgba(0,0,0,0.72) 60%)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-3xl h-full flex flex-col overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(250,204,21,0.03) 100%)",
              backdropFilter: "blur(48px) saturate(180%)",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "-24px 0 80px rgba(0,0,0,0.55), inset 1px 0 0 rgba(255,255,255,0.07)",
            }}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* Ambient orbs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(250,204,21,0.25) 0%, transparent 70%)", filter: "blur(40px)" }} />
              <div className="absolute bottom-16 -left-16 w-44 h-44 rounded-full" style={{ background: "radial-gradient(circle, rgba(80,100,255,0.2) 0%, transparent 70%)", filter: "blur(32px)" }} />
            </div>

            {/* Header */}
            <div className="relative z-10 shrink-0 flex items-center justify-between px-6 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "rgba(250,204,21,1)", boxShadow: "0 0 8px rgba(250,204,21,0.8)" }} />
                <span className="font-mono text-xs tracking-widest" style={{ background: "var(--brand-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  CURRICULUM VITAE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Suryaa_Senthilkumar_Shanthi_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 rounded-full transition-all"
                  style={{ background: "rgba(250,204,21,0.1)", border: "1px solid rgba(250,204,21,0.25)", color: "rgba(250,204,21,0.9)" }}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a2 2 0 002 2h14a2 2 0 002-2v-3" /></svg>
                  DOWNLOAD
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full transition-colors"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF iframe */}
            <div className="relative z-10 flex-1 overflow-hidden p-3">
              <div className="w-full h-full rounded-xl overflow-hidden" style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" }}>
                <iframe
                  src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                  className="w-full h-full border-0"
                  title="Suryaa Senthilkumar Shanthi's CV"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function KrittikaReportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(250,204,21,0.05) 0%, rgba(0,0,0,0.72) 60%)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Liquid glass panel */}
          <motion.div
            className="relative z-10 w-full max-w-3xl h-full flex flex-col overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(250,204,21,0.03) 100%)",
              backdropFilter: "blur(48px) saturate(180%)",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "-24px 0 80px rgba(0,0,0,0.55), inset 1px 0 0 rgba(255,255,255,0.07)",
            }}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* Ambient orbs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(250,204,21,0.25) 0%, transparent 70%)", filter: "blur(40px)" }} />
              <div className="absolute bottom-16 -left-16 w-44 h-44 rounded-full" style={{ background: "radial-gradient(circle, rgba(80,100,255,0.2) 0%, transparent 70%)", filter: "blur(32px)" }} />
            </div>

            {/* Header */}
            <div className="relative z-10 shrink-0 flex items-center justify-between px-6 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "rgba(250,204,21,1)", boxShadow: "0 0 8px rgba(250,204,21,0.8)" }} />
                <span className="font-mono text-xs tracking-widest" style={{ background: "var(--brand-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  KRITTIKA · RESEARCH REPORT
                </span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-full transition-colors" style={{ color: "rgba(255,255,255,0.4)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* PDF iframe — full remaining height */}
            <div className="relative z-10 flex-1 overflow-hidden p-3">
              <div className="w-full h-full rounded-xl overflow-hidden" style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)" }}>
                <iframe
                  src="/krittika-report.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                  className="w-full h-full border-0"
                  title="Krittika Project Report"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function OOODetailModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-2xl h-full bg-card border-l border-primary/20 flex flex-col overflow-hidden"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary accent-solid" />
                <span className="font-mono text-xs text-primary tracking-widest">PROJECT DETAIL</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">

              {/* Tags & title */}
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["COMPUTER ARCHITECTURE", "OUT OF ORDER EXECUTION", "REGISTER RENAMING", "C++", "PIPELINE SIMULATION"].map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">A Cycle-Accurate Superscalar Pipeline Simulator with Out-of-Order Execution and Register Renaming</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A full cycle-accurate simulator implemented in C++ that models a 7-stage superscalar pipeline with configurable execution width, in-order and out-of-order scheduling policies, register renaming via a Register Alias Table (RAT) and Reorder Buffer (ROB), and a load-latency model. The simulator is validated against SPEC2006 trace files and designed to quantify how much pipeline performance is recoverable through out-of-order scheduling under varying memory latency conditions.
                </p>
              </div>

              {/* Spec table */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// SPECIFICATIONS</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "PIPELINE STAGES", value: "7 stages" },
                    { label: "PIPELINE WIDTH", value: "1 wide and 2 wide" },
                    { label: "EXECUTION", value: "In order and OOO" },
                    { label: "LOAD LATENCY", value: "1 cycle and 4 cycles" },
                    { label: "BRANCH PREDICTION", value: "Perfect (assumed)" },
                    { label: "BENCHMARKS", value: "SPEC2006" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background border border-border rounded-sm p-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-1">{label}</p>
                      <p className="text-sm font-bold font-mono text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pipeline Structure */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// PIPELINE STRUCTURE</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The 7-stage pipeline models Fetch, Decode, Rename, Dispatch, Issue, Execute, and Commit. The Rename stage maps architectural registers to physical registers using a RAT, eliminating WAR and WAW hazards and allowing true out-of-order execution limited only by RAW data dependencies.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Reorder Buffer enforces in-order commit, maintaining precise architectural state for exception handling and branch misprediction recovery. Pipeline width is configurable at N=1 and N=2 to isolate the effect of instruction-level parallelism on throughput.
                </p>
              </div>

              {/* Scheduling Policies */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// SCHEDULING POLICIES</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The simulator implements two issue policies: <span className="text-foreground">in-order</span> (instructions issue in program order) and <span className="text-foreground">oldest-ready-first</span> (OOO, where the oldest instruction with all operands ready is issued first). These are crossed with two load latency models (1 cycle and 4 cycles) to produce four configurations whose IPC is compared across SPEC2006 workloads.
                </p>
              </div>

              {/* Comparison table */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// CONFIGURATION COMPARISON</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      policy: "In order",
                      latency: "OB latency: 1",
                      tag: "Latency 1",
                      desc: "In order, instructions execute strictly in program order. Short load latency means limited opportunity cost."
                    },
                    {
                      policy: "Oldest ready first",
                      latency: "OOO",
                      tag: "Latency 1",
                      desc: "The most revealing configuration. The scheduler fills the four-cycle load latency window with independent instructions, recovering most of the stall cycles."
                    },
                    {
                      policy: "In order",
                      latency: "OB latency: 4",
                      tag: "Latency 4",
                      desc: "High load latency with no scheduling flexibility. Every load-dependent chain stalls the full pipeline for four cycles."
                    },
                    {
                      policy: "Oldest ready first",
                      latency: "OOO",
                      tag: "Latency 4",
                      desc: "Out-of-order scheduling at high latency shows the maximum benefit. Independent instructions keep functional units busy while loads resolve, minimising wasted cycles."
                    },
                  ].map(({ policy, latency, tag, desc }) => (
                    <div key={policy + tag} className="bg-background border border-border rounded-sm p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-foreground">{policy}</span>
                        <span className="text-[10px] font-mono text-primary px-1.5 py-0.5 bg-primary/10 border border-primary/20 rounded-sm">{tag}</span>
                      </div>
                      <p className="text-[10px] font-mono text-muted-foreground">{latency}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key finding */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// KEY FINDING</p>
                <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    "The gap between in order and out of order scheduling widens dramatically as load latency increases. This is precisely the motivation for out of order execution in real processors: memory latency is not fixed, cache misses can cost hundreds of cycles, and the only way to hide that latency is to find independent work to execute while the load is pending. The simulator quantifies exactly how much of that latency can be recovered as a function of the instruction mix and pipeline width."
                  </p>
                </blockquote>
              </div>

              {/* Tools */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// TOOLS</p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 p-3 bg-background border border-border rounded-sm">
                    <span className="font-mono text-xs text-primary font-bold">C++</span>
                    <span className="text-muted-foreground text-xs">:</span>
                    <span className="text-xs text-muted-foreground">Full Simulator</span>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="pt-2 pb-4">
                <a
                  href="https://github.com/suryaa2902/Out-of-Order-Pipeline-with-In-Order-Commit"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
                >
                  <Github className="w-4 h-4" />
                  VIEW SOURCE: github.com/suryaa2902/Out-of-Order-Pipeline-with-In-Order-Commit
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SRAMDetailModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.div
            className="relative z-10 w-full max-w-2xl h-full bg-card border-l border-primary/20 flex flex-col overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* Glowing left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary accent-solid" />
                <span className="font-mono text-xs text-primary tracking-widest">PROJECT DETAIL</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">

              {/* Title & tags */}
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["VLSI", "MEMORY DESIGN", "CADENCE VIRTUOSO", "VERILOG", "XILINX VIVADO"].map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Designing a 512-bit SRAM from the Ground Up</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A full-custom memory design project implementing a complete 16×4 SRAM array (512 bits total) using 6T SRAM cells in Cadence Virtuoso at 45nm predictive technology. The project spans transistor-level cell design, write margin characterisation, row decoder logic, column circuitry, precharge, sense amplifiers, and RTL modelling verified in Xilinx Vivado.
                </p>
              </div>

              {/* Spec table */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// SPECIFICATIONS</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "ARRAY SIZE", value: "512 bits" },
                    { label: "CELL SIZING", value: "100 : 150 : 230" },
                    { label: "ADDRESS WIDTH", value: "6-bit" },
                    { label: "ROW DECODER", value: "4×16" },
                    { label: "GATE LENGTH", value: "45 nm" },
                    { label: "MUX", value: "4:1 TG" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background border border-border rounded-sm p-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-1">{label}</p>
                      <p className="text-sm font-bold font-mono text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cell Design */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// CELL DESIGN</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The 6T SRAM cell is built from two cross-coupled inverters, forming the storage latch, gated by two NMOS access transistors. Stability depends critically on transistor sizing. The <span className="text-foreground font-mono">cell ratio</span> (pull-down strength vs. access) governs read SNM, while the <span className="text-foreground font-mono">pull-up ratio</span> (access vs. pull-up) determines write-ability.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Sizing was swept in Cadence Virtuoso DC simulations across Wpu : Wax : Wpd combinations. The final choice of <span className="text-foreground font-mono">100 : 150 : 230 nm</span> was selected to maintain a positive write margin and adequate read static noise margin (SNM) simultaneously; a non-trivial trade-off at this feature size.
                </p>
              </div>

              {/* Write Margin */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// WRITE MARGIN</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Write margin analysis was performed by sweeping transistor widths and measuring the minimum write voltage required to flip the cell. The butterfly curve method was used to extract SNM at each sizing point.
                </p>
                <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    "Write margin was characterised across varying transistor widths, confirming that the chosen sizing maintains a positive margin across process corners. This kind of cell-level analysis is critical before committing to array-level layout. A marginal cell degrades catastrophically at scale."
                  </p>
                </blockquote>
              </div>

              {/* Column Circuitry */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// COLUMN CIRCUITRY</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  Each column pair includes a <span className="text-foreground">precharge circuit</span> that equalises BL and BLB to V<sub>DD</sub> before every access cycle, ensuring a clean differential for the sense amplifier. A PMOS equaliser transistor is also included to minimise precharge time.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The <span className="text-foreground">sense amplifier</span> (cross-coupled latch type) detects the small differential signal developed during a read and amplifies it to full logic levels. It is enabled only after the differential has grown to a reliable threshold to prevent meta-stability.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Column selection uses a <span className="text-foreground font-mono">4:1 transmission-gate MUX</span> at L=45nm, W=90nm to route one of four bitline pairs to the shared sense amplifier, reducing area without sacrificing read performance.
                </p>
              </div>

              {/* Read Operation */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// READ OPERATION</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  During a read, both bitlines are precharged to V<sub>DD</sub>. The wordline then activates the access transistors, allowing the stored node to discharge one bitline. The resulting differential (typically 50–150 mV) is detected by the sense amplifier.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Read stability is preserved by ensuring the cell ratio keeps the internal storage node voltage below the trip point of the inverter, preventing a destructive read. Transient simulations in Cadence Virtuoso verified correct operation across slow, typical, and fast process corners.
                </p>
              </div>

              {/* Tools */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// TOOLS</p>
                <div className="flex flex-col gap-2">
                  {[
                    { name: "CADENCE VIRTUOSO", role: "Schematic & Layout" },
                    { name: "VERILOG", role: "RTL Model" },
                    { name: "XILINX VIVADO", role: "Simulation & Waveform" },
                  ].map(({ name, role }) => (
                    <div key={name} className="flex items-center gap-3 p-3 bg-background border border-border rounded-sm">
                      <span className="font-mono text-xs text-primary font-bold">{name}</span>
                      <span className="text-muted-foreground text-xs">:</span>
                      <span className="text-xs text-muted-foreground">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub link */}
              <div className="pt-2 pb-4">
                <a
                  href="https://github.com/suryaa2902/512-bit-SRAM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
                >
                  <Github className="w-4 h-4" />
                  VIEW SOURCE: github.com/suryaa2902/512-bit-SRAM
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CacheDetailModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-2xl h-full bg-card border-l border-primary/20 flex flex-col overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary accent-solid" />
                <span className="font-mono text-xs text-primary tracking-widest">PROJECT DETAIL</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">

              {/* Title & tags */}
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["COMPUTER ARCHITECTURE", "CACHE DESIGN", "DRAM MODELING", "C++", "MULTICORE SYSTEMS"].map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Multi-core Cache Partitioning with DRAM-level Memory Modeling</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A full-system memory hierarchy simulator built in C++, modelling private L1 caches per core, a shared unified L2, and a 16-bank DRAM with realistic row-buffer behavior. The project investigates how cache partitioning strategies affect inter-application interference and average memory access time, benchmarked against SPEC2006 workloads.
                </p>
              </div>

              {/* Spec table */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// SPECIFICATIONS</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "L1 CACHE", value: "Private per core" },
                    { label: "L2 CACHE", value: "Shared, unified" },
                    { label: "DRAM BANKS", value: "16" },
                    { label: "ROW BUFFER", value: "1024 bytes" },
                    { label: "WRITE POLICY", value: "Writeback + allocate" },
                    { label: "BENCHMARKS", value: "SPEC2006" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background border border-border rounded-sm p-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-1">{label}</p>
                      <p className="text-sm font-bold font-mono text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cache Hierarchy */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// CACHE HIERARCHY</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  Each core has a dedicated <span className="text-foreground">private L1 cache</span>, ensuring fast single-core access with no cross-core contention at the first level. The <span className="text-foreground">shared L2</span> is set-associative and serves all cores, making it the first point where inter-application interference can emerge.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Cache partitioning is applied at the L2 level, statically allocating way-groups to each application. This prevents cache thrashing between co-running workloads and was observed to reduce L2 miss rates by up to 30% under mixed SPEC2006 pairs, directly lowering average memory access time.
                </p>
              </div>

              {/* DRAM Model */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// DRAM MODEL</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The DRAM model implements a <span className="text-foreground">16-bank architecture</span> with a 1024-byte row buffer per bank. Requests are scheduled using a first-ready, first-come-first-served (FR-FCFS) policy, which prioritises row-buffer hits to maximise throughput.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Row buffer hit, miss, and conflict rates are tracked independently per bank. This granularity revealed that applications with streaming access patterns (e.g., LBM) systematically evict rows opened by latency-sensitive workloads (e.g., LIBQ), a form of interference invisible to cache-only models.
                </p>
              </div>

              {/* Cache Partitioning */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// CACHE PARTITIONING</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  Partitioning experiments compared a baseline shared-cache configuration against static way-partitioned and dynamic priority-based schemes. The shared baseline showed significant L2 conflict misses when running mixed workloads, while static partitioning eliminated cross-application evictions entirely.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Results showed up to a <span className="text-foreground font-mono">30% reduction in average memory access time</span> with partitioning enabled, driven primarily by improved L2 hit rates and reduced DRAM row-buffer conflicts downstream.
                </p>
              </div>

              {/* Key Finding */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// KEY FINDING</p>
                <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    "The most revealing result came from comparing DRAM behavior in isolated vs. mixed runs. When two applications share DRAM banks, row buffer hit rates drop significantly; not because either application's memory access pattern changed, but because they thrash each other's open rows. This kind of interference is invisible at the cache level and only becomes measurable when modeling the full memory hierarchy end to end."
                  </p>
                </blockquote>
              </div>

              {/* Tools */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// TOOLS</p>
                <div className="flex flex-col gap-2">
                  {[
                    { name: "C++", role: "Full Simulator" },
                    { name: "SPEC2006", role: "RISC, LBM, LIBQ Benchmarks" },
                    { name: "MAKEFILE", role: "Build System" },
                  ].map(({ name, role }) => (
                    <div key={name} className="flex items-center gap-3 p-3 bg-background border border-border rounded-sm">
                      <span className="font-mono text-xs text-primary font-bold">{name}</span>
                      <span className="text-muted-foreground text-xs">:</span>
                      <span className="text-xs text-muted-foreground">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub link */}
              <div className="pt-2 pb-4">
                <a
                  href="https://github.com/suryaa2902/Cache-Partitioning-for-Multi-Level-System"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
                >
                  <Github className="w-4 h-4" />
                  VIEW SOURCE: github.com/suryaa2902/Cache-Partitioning-for-Multi-Level-System
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PipelineDetailModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-2xl h-full bg-card border-l border-primary/20 flex flex-col overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary accent-solid" />
                <span className="font-mono text-xs text-primary tracking-widest">PROJECT DETAIL</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">

              {/* Title & tags */}
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["COMPUTER ARCHITECTURE", "VERILOG", "BRANCH PREDICTION", "OUT-OF-ORDER EXECUTION", "C++"].map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded-sm">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Superscalar Pipeline with Branch Prediction and Data Forwarding</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A cycle-accurate superscalar processor simulator built in C++, modelling a 5-stage out-of-order pipeline with N-wide fetch, register renaming via a Register Alias Table (RAT) and Reorder Buffer (ROB), a reservation station, and three interchangeable branch predictors. The design is validated against SPEC2006 benchmarks and cross-checked with a Verilog RTL implementation.
                </p>
              </div>

              {/* Spec table */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-4">// SPECIFICATIONS</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "N WIDE", value: "N = 1, 2" },
                    { label: "EX AND MEM PATHS", value: "Full forwarding" },
                    { label: "PREDICTORS", value: "Always Taken, GShare" },
                    { label: "HISTORY BITS", value: "12 bits" },
                    { label: "PREDICTOR TYPE", value: "2-bit saturating" },
                    { label: "BENCHMARKS", value: "SPEC2006" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background border border-border rounded-sm p-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-1">{label}</p>
                      <p className="text-sm font-bold font-mono text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frontend */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// FRONTEND: FETCH AND DECODE</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The frontend fetches up to N instructions per cycle using a <span className="text-foreground">2-bit saturating counter branch predictor</span> paired with a Branch Target Buffer (BTB) for next-PC prediction. The BTB is indexed by the lower PC bits and holds the predicted target address for taken branches.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The decode stage implements a complete RISC instruction decoder with immediate extraction, sign extension, and illegal instruction detection, separating frontend concerns cleanly from backend dispatch.
                </p>
              </div>

              {/* Hazard / Reservation Station */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// HAZARD: RESERVATION STATION</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The reservation station holds in-flight instructions waiting on operands, dispatching them to execution units as soon as both source operands become available. Entries are allocated at dispatch and freed on issue. An age-based priority scheme ensures forward progress and avoids starvation.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The station broadcasts result tags on execution completion via a common data bus (CDB), waking dependent instructions in the same cycle. This eliminates RAW hazards without stalling the pipeline for multi-cycle operations.
                </p>
              </div>

              {/* Backend */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// BACKEND AND DISPATCH: REGISTER RENAMING</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  A <span className="text-foreground">Register Alias Table (RAT)</span> maps architectural registers to physical registers, maintaining separate speculative and architectural state. The free list manager tracks available physical registers and reclaims them on commit or flush.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Renaming eliminates false dependencies (WAR and WAW hazards) and enables true out-of-order execution. Only RAW dependencies remain, and these are handled by the reservation station through CDB snooping.
                </p>
              </div>

              {/* Commit / ROB */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// COMMIT: REORDER BUFFER</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  The <span className="text-foreground">Reorder Buffer (ROB)</span> allows out-of-order execution while maintaining precise in-order commit. Instructions enter the ROB at dispatch and retire only when they reach the head and have completed execution, ensuring precise exception handling.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  On branch misprediction, the ROB drives a full pipeline flush, restoring the architectural RAT state and freeing all in-flight physical registers. Performance counters track IPC, branch accuracy, and ROB occupancy throughout execution.
                </p>
              </div>

              {/* Key finding */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// KEY FINDING</p>
                <blockquote className="border-l-2 border-primary pl-4 py-1 bg-primary/5 rounded-r-sm">
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    "The most instructive result from the simulator was comparing forwarding off versus forwarding on at N=2. The cycle count difference was substantial, but the more revealing finding was where forwarding could not help: load instructions whose results are not available until the Memory stage still impose a one-cycle stall on any dependent instruction in the Execute slot, regardless of how wide the forwarding network is. The hazard is not a design flaw but a physical constraint."
                  </p>
                </blockquote>
              </div>

              {/* Tools */}
              <div>
                <p className="font-mono text-xs text-muted-foreground tracking-widest mb-3">// TOOLS</p>
                <div className="flex flex-col gap-2">
                  {[
                    { name: "C++", role: "Behavioral Simulator" },
                    { name: "VERILOG", role: "RTL Implementation" },
                    { name: "XILINX VIVADO", role: "Synthesis and Simulation" },
                    { name: "VPI", role: "Waveform Traces" },
                  ].map(({ name, role }) => (
                    <div key={name} className="flex items-center gap-3 p-3 bg-background border border-border rounded-sm">
                      <span className="font-mono text-xs text-primary font-bold">{name}</span>
                      <span className="text-muted-foreground text-xs">:</span>
                      <span className="text-xs text-muted-foreground">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub links */}
              <div className="pt-2 pb-4 flex flex-col gap-2">
                <a
                  href="https://github.com/suryaa2902/5-Stage-Superscalar-Pipeline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
                >
                  <Github className="w-4 h-4" />
                  C++ SIMULATOR: github.com/suryaa2902/5-Stage-Superscalar-Pipeline
                </a>
                <a
                  href="https://github.com/suryaa2902/Superscalar-Pipeline-in-Verilog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono font-semibold bg-primary accent-solid text-primary-foreground hover:bg-primary/85 transition-colors rounded-sm px-4 py-2"
                >
                  <Github className="w-4 h-4" />
                  VERILOG RTL: github.com/suryaa2902/Superscalar-Pipeline-in-Verilog
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

