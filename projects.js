var PROJECTS = [
  {
    title: "RISC-V CPU, RTL to Layout",
    accent: "#44AA99",   // Tol muted teal
    titleItalic: "— EECS 151 ASIC",
    when: "EECS 151 · Fall 2026",
    yap: "0.26 ns of slack. plenty.",
    desc: "A pipelined RV32I processor with its own instruction and data caches, built with a partner in SystemVerilog and taken through the full ASIC flow to a placed-and-routed chip in SkyWater 130 nm. It runs at 50 MHz, averages 11.3 mW across 12 benchmarks, and passes every ISA and benchmark test in RTL, post-synthesis and post-place-and-route simulation.",
    tags: ["SystemVerilog", "RV32I", "Cadence Genus", "Innovus", "Pegasus", "Synopsys VCS", "Hammer", "Sky130"],
    link: "",
    figures: [
      {
        src: "images/asic_datapath.webp",
        full: "images/asic_datapath_full.webp",
        alt: "Five-stage RV32I datapath with forwarding, hazard and branch-redirect paths",
        caption: "The 5-stage datapath I drew to match the RTL: forwarding paths in green, PC redirects in purple, hazard control in red. Click for full size."
      },
      {
        src: "images/asic_layout.webp",
        alt: "Placed and routed chip in Cadence Innovus, with the ten cache SRAM macros in the centre",
        caption: "The routed chip in Innovus. The two rows of blocks are the cache SRAMs; the grey cloud beside them is the core's standard cells.",
        side: true
      }
    ],
    table: {
      highlight: 2,
      caption: "Each design at the same 20 ns clock. Cycles and power are geometric means over the 12 benchmarks; a higher figure of merit is better.",
      head: ["Design", "Cycles", "Power (mW)", "FOM"],
      rows: [
        ["5-stage, as submitted", "139,986", "11.32", "12.36"],
        ["+ 2-line D-cache buffer", "138,169", "14.24", "11.45"],
        ["4-stage, memory access in decode", "131,137", "11.35", "13.19"]
      ]
    },
    sections: [
      {
        heading: "Pipeline",
        body: "A classic IF, ID, EX, MEM, WB pipeline. The SRAMs are synchronous, so each cache doubles as a pipeline register: the address goes in one cycle and the data comes out the next. A forwarding unit feeds the ALU from MEM and WB, and the register file writes through so WB and ID can share a cycle. The hazard unit inserts one bubble for a load followed by its use, flushes two instructions on a taken branch, and freezes every stage while a cache misses."
      },
      {
        heading: "The cache",
        body: "I built one cache module that serves as both the instruction and data cache: 4 KB, direct-mapped, write-back and write-allocate, 64 lines of 16 words. Four 256×32 SRAMs hold the data, each storing one word of every 128-bit row, so a single memory beat fills a whole row in one cycle. A fifth SRAM holds the valid bit, dirty bit and tag. A 6-state FSM gives 1-cycle load hits, 2-cycle store hits, 7-cycle clean misses and 15-cycle dirty misses, and the testbench reached 100% functional coverage. Against an ideal single-cycle memory it costs 1.18× in geometric-mean cycles."
      },
      {
        heading: "Physical design",
        body: "We synthesized with Genus and placed and routed with Innovus through Berkeley's Hammer flow. The final chip meets setup and hold at 20 ns with 0.26 ns of post-route slack and no routing DRC violations, on a 3588 × 5188 µm floorplan at 14.7% density. Each SRAM read takes about 6 ns, and the critical path runs through the MEM-to-EX forwarding path into the ALU."
      },
      {
        heading: "Measure, then redesign",
        process: true,
        body: "The course scores designs on one figure of merit: frequency over cycles, divided by the cube root of area times power. So a feature has to save more cycles than about a third of the power it adds. A small buffer of recent data-cache lines cut cycles 1.3% but raised power 26%, which lowered FOM, so I removed it. Moving the data-cache request into decode did pay: it removed the load-use bubble and the MEM stage, cut cycles 6.3% across all 12 benchmarks (16% on sum and replace), and raised FOM from 12.36 to 13.19 at the same clock."
      }
    ]
  },
  {
    title: "Agentic PDK Migration",
    kind: "research",
    titleItalic: "— Berkeley Architecture Research",
    when: "BAR · Aug 2026 –",
    yap: "teaching an agent to read a PDK.",
    desc: "Undergraduate researcher at Berkeley Architecture Research (Aug 2026 – present). Our team is building an agentic LLM loop that migrates a Chipyard Rocket-core SoC's physical design from the open-source SkyWater 130 nm PDK to the Cadence SKY130 PDK, without a person writing the migration.",
    tags: ["Hammer", "Cadence Genus", "Innovus", "Tcl", "Chisel", "Chipyard", "Sky130", "LLM agents"],
    link: "",
    sections: [
      {
        heading: "The problem",
        body: "Both PDKs target the same SkyWater 130 nm process but ship different files, so moving a design between them means reworking the whole Hammer setup: new standard cells, new tech files, power straps, and later SRAMs, I/O cells and level shifters. It's careful, tedious work that today takes a person, which makes it a good test of whether an agent can do real physical-design engineering."
      },
      {
        heading: "How the loop works",
        body: "An agent edits the Hammer configuration in a sandbox, Hammer runs one flow stage with the Cadence tools, and an evaluator with no AI in it condenses the logs and scores how far the design got: tech plugin loads, synthesis, floorplan and power straps, place-and-route, DRC, then LVS. The errors and the score go back to the agent for its next attempt. A hand-done reference migration exists, but the agent never sees it; it's only used to compare afterward."
      },
      {
        heading: "My part",
        body: "I'm scaffolding the loop on Hammer with Cadence Genus and Innovus: Tcl generation, netlist parsing, PDK edits, macro placement and power strapping. I also wrote Chisel generators that produce Verilog RTL within Chipyard."
      }
    ]
  },
  {
    title: "Canny on Graviton3",
    accent: "#332288",   // Tol muted indigo
    titleItalic: "— CS 152 Lab 5",
    when: "CS 152 · Fall 2026",
    yap: "same pixels, 12× sooner.",
    desc: "Optimized a 10-stage Canny edge-detection and contour pipeline in C on a 4-core AWS Graviton3, cutting kernel time from 66.2 ms to 5.5 ms (12.0×) without changing a single output bit. Every change was one experiment: profile, form a hypothesis, change one thing, check against the reference, measure.",
    tags: ["C", "Arm NEON", "OpenMP", "APerf / perf", "AWS Graviton3"],
    link: "",
    ladder: {
      caption: "Whole-pipeline speedup after each round of changes, on a 1024×1024 image (mean of 40 runs).",
      steps: [
        { label: "Starter code, 66.2 ms", value: 1.0 },
        { label: "OpenMP across rows", value: 3.3 },
        { label: "NEON blur", value: 4.86 },
        { label: "Integer gradient test, NEON Sobel", value: 8.25 },
        { label: "Stage fusion, faster hysteresis, 5.5 ms", value: 12.0 }
      ]
    },
    sections: [
      {
        heading: "Where the time went",
        process: true,
        body: "Blur, Sobel and gradient took about 80% of the run. Hardware counters showed the cores were already busy, with an IPC of 3 to 5 and few cache misses or mispredicts. With CPI already good and the clock fixed, the Iron Law leaves one lever: instruction count. Do less work per pixel, and process several pixels per instruction."
      },
      {
        heading: "Threads and SIMD",
        body: "The first five stages have no dependence between rows, so OpenMP splits rows across the four cores. NEON registers are 128 bits, so with 16-bit accumulators each instruction handles 8 pixels. Blur needed its border clamps moved out of the inner loop first."
      },
      {
        heading: "Don't compute what you don't need",
        body: "The gradient stage computed a double-precision atan2 just to sort each pixel into one of four direction bins. I replaced it with an exact integer test on |gx| and |gy| against tan 22.5° = √2 − 1. Because √2 is irrational, no integer input lands on a boundary, so the result matches bit for bit, and the per-pixel branches became SIMD compare-and-select masks. After this round, blur, Sobel and gradient each ran 27× to 122× faster than at the start."
      },
      {
        heading: "Fusion, and Amdahl's law",
        body: "Once the pixel stages were fast, moving whole images between them was the cost, so I fused blur through threshold into one row-pipelined pass with small per-thread ring buffers that stay in cache. Hysteresis had become the largest stage, so I rewrote its flood fill with a bounds-check-free fast path and NEON scans (1.96 ms to 0.35 ms). What remains is mostly graph tracing, which follows edges rather than rows and needs different techniques."
      }
    ]
  },
  {
    title: "AlexNet on Trainium2",
    accent: "#882255",   // Tol muted wine
    titleItalic: "— CS 152 Lab 6",
    when: "CS 152 · Fall 2026",
    yap: "no cache. every byte is a DMA.",
    desc: "Wrote and fused custom NKI kernels for AlexNet inference on one AWS Trainium2 NeuronCore, cutting forward-pass latency from 2.815 ms to 1.347 ms at FP32 while matching the reference outputs. Profiling showed the biggest cost was not any layer but the idle gaps between 17 kernel launches.",
    tags: ["Python", "AWS NKI", "Neuron SDK", "Neuron Explorer", "AWS Trainium2"],
    link: "",
    ladder: {
      caption: "Speedup over the starter after each change. The last step is from a profiled run; the last scored run measured 1.90×.",
      steps: [
        { label: "Starter, 17 kernels", value: 1.0 },
        { label: "Fuse conv3 → conv5 and pool3", value: 1.27 },
        { label: "Retile conv2 for the PSUM bank", value: 1.32 },
        { label: "Fuse FC1 → FC3", value: 1.62 },
        { label: "Fuse pool1 → conv2 → pool2", value: 1.90, shown: "1.90" },
        { label: "Pad inside conv1 packing, 4 kernels", value: 2.09 }
      ]
    },
    sections: [
      {
        heading: "Why it's different from a CPU",
        body: "Trainium's on-chip SBUF is a software-managed scratchpad, not a cache. Nothing is cached or evicted for you: every byte that moves between HBM and SBUF is a DMA the kernel issues itself. Speed depends on how large and contiguous each DMA is, how many of the 128 partitions each engine uses, and how often data makes a round trip through HBM."
      },
      {
        heading: "Profile first",
        process: true,
        body: "A Neuron Explorer capture of the starter showed 21% of device time, 549 µs, was idle gaps at kernel boundaries, with separate padding kernels writing tensors to HBM only for the next kernel to read them straight back. Fusing the network into 4 kernels that keep every activation on chip cut idle time to 93 µs."
      },
      {
        heading: "Layouts that line up",
        body: "In the fused FC1 to FC3 kernel I swapped the matmul operands so each layer's output lands already laid out as the next layer's input, with no transposes or HBM round trips: fewer, larger DMAs and FC device time down from about 700 µs to 299 µs. For conv2, the real tile-size limit was the Tensor Engine's output width (N ≤ 512, one PSUM bank), not SBUF capacity, so I raised it from 4 to 16 rows per tile."
      },
      {
        heading: "What's left",
        body: "In the final profile, 44% of device time is conv1's patch packing, which runs on only 3 of the Vector Engine's 128 partitions because the image tile holds just the 3 colour channels. Putting channel and filter row on the partition axis would cut the work per partition by about 11×."
      }
    ]
  },
  {
    title: "Transpose × Cache",
    accent: "#CC6677",   // Tol muted rose
    titleItalic: "— CS 152 Lab 2",
    when: "CS 152 · Fall 2026",
    yap: "512 misses. that's the floor.",
    desc: "Co-designed a cache and a blocked 64×64 matrix-transpose kernel under three hardware area budgets, measured in cycle-accurate Chipyard RTL simulation. Tiling the transpose so a tile's working set fits the cache sets a column can reach cut cycles 3.4× to 5.9×, and at the largest budget every cache line was fetched exactly once.",
    tags: ["C", "RISC-V", "Chipyard", "Verilator"],
    link: "",
    table: {
      highlight: 2,
      caption: "Naive versus blocked transpose at each of the three area budgets, with speedup in cycles. 512 misses is the compulsory floor for the two matrices.",
      head: ["Cache", "Tile", "Misses", "Speedup"],
      rows: [
        ["2 KiB, 1-way", "8×8", "4,472 → 1,168", "3.4×"],
        ["4 KiB, 1-way", "16×16", "4,412 → 692", "4.9×"],
        ["8 KiB, 2-way", "16×16", "4,352 → 512", "5.9×"]
      ]
    },
    widget: {
      src: "widgets/loop-tiling.html",
      title: "Interactive loop tiling and cache simulator",
      label: "Try the cache simulator",
      caption: "An interactive version of the same idea: a 128 × 128 matrix sum through a 2 KiB 4-way cache. Step it row by row, column by column or tiled, and watch each miss get classified as compulsory, capacity or conflict. The second tab does the same for a sliding cross-correlation window."
    },
    sections: [
      {
        heading: "Tuned versus oblivious",
        body: "A cache-oblivious recursive transpose adapts to any cache without tuning but adds stack traffic. Hand-tuned blocking beat it by up to 1.21× in cycles, but the best tile size changed with the cache geometry, while the oblivious kernel needed no retuning."
      }
    ]
  },
  {
    title: "Indico Labs",
    titleItalic: "— Software Engineering Intern",
    when: "London · Summer 2026",
    yap: "slides that build themselves.",
    desc: "Software engineering intern at Indico Labs in London (Jun – Aug 2026), through Berkeley's Global Internship Program. I worked on SlideGenPlugIn, an AI-native PowerPoint add-in, adding LLM-agent features built on a RAG pipeline and a custom DSL that maps survey data onto slides.",
    tags: ["Python", "RAG", "FAISS", "sentence-transformers", "pandas", "LLM agents"],
    link: "",
    sections: [
      {
        heading: "Better retrieval",
        body: "The agent translates plain-English requests into the company's in-house query language. I redesigned retrieval in the production RAG pipeline, scaling retrieval depth to how complex the query is and adding a FAISS similarity threshold, which improved accuracy on the hardest evaluation set by 67% (relative)."
      },
      {
        heading: "No more timeouts",
        process: true,
        body: "Users were hitting agent timeouts. Profiling the request hot path showed every request deserialized every uploaded table again, so I added a process-level DataFrame cache, which eliminated the user-facing timeouts."
      },
      {
        heading: "Grading what the model actually does",
        body: "Outputs were scored by string similarity, which rewards queries that look right but run wrong. I replaced it with a four-stage ladder built on the production DSL engine: does the output parse, is its parse tree equivalent, does it produce the right output shape, and does it match exactly when executed."
      }
    ]
  },
  {
    title: "Autonomous Drone",
    titleItalic: "— Infineon Sponsored",
    yap: "it flies. usually.",
    desc: "An Infineon-sponsored autonomous drone achieving 92% parking spot detection accuracy. Integrates PSoC 6 edge inference, a dual Raspberry Pi compute architecture, and a full DroneKit-Python autonomous flight stack interfacing with a Pixhawk flight controller.",
    tags: ["C++", "Python", "PSoC 6", "YOLOv8n", "Raspberry Pi", "DroneKit"],
    image: "images/drone_overview.jpg",
    imageAlt: "Drone overview",
    link: "",
    sections: [
      {
        heading: "Computer Vision — Parking Detection",
        body: "Fine-tuned YOLOv8n on a custom parking dataset and optimized inference for constrained edge hardware by pruning irrelevant classes, reducing model size while preserving 92% detection accuracy. Inference runs on a PSoC 6 AI board at the edge."
      },
      {
        heading: "Autonomous Flight Stack",
        body: "Developed a DroneKit-Python control stack covering autonomous takeoff, perimeter calibration, spatial memory navigation, and precision landing. A UDP/TCP networking layer streams real-time GPS coordinates to remote devices during flight."
      },
      {
        heading: "Edge Classification",
        body: "The PSoC 6 board runs concurrent emergency siren classification alongside parking detection, allowing the drone to abort or reroute autonomously in response to audio events without offloading to the ground station."
      }
    ]
  },
  {
    title: "Silicarise Technology",
    titleItalic: "— Software Validation Intern",
    yap: "found 8 race conditions. they lost.",
    desc: "Software Validation Engineer Intern at Silicarise Technology, Penang, Malaysia (Jul – Aug 2025). Overhauled the embedded software test infrastructure for K80 embedded systems, expanding API test coverage from 45% to 87% and surfacing critical concurrency bugs before deployment.",
    tags: ["C/C++", "GoogleTest", "QEMU", "Docker", "RISC-V", "Multithreading"],
    image: "",
    imageAlt: "",
    link: "",
    sections: [
      {
        heading: "Test Suite Migration",
        body: "Migrated the existing C unit test suite to the GoogleTest framework and authored 50+ additional test cases, catching 15+ critical edge-case failures that would have reached deployment."
      },
      {
        heading: "Concurrency & Emulation",
        body: "Introduced multithreaded test scenarios in C++ to stress-test concurrency behavior in K80 embedded software, uncovering 8 race conditions and deadlocks. Containerized RISC-V emulation with QEMU and Docker, cutting environment setup time by 60%."
      }
    ]
  },
  {
    title: "Lawrence Berkeley Lab",
    kind: "research",
    titleItalic: "— Undergraduate Researcher",
    when: "LBNL · Mar 2026 –",
    yap: "microbes have opinions too",
    desc: "Undergraduate researcher in LBNL's Environmental Genomics & Systems Biology division (Mar 2026 – present). Building a natural-language-to-SQL query interface over DuckDB for KG-Microbe, a large-scale knowledge graph integrating microbial genomics, taxonomy, and trait data across DOE KBase and NIH Bridge2AI platforms.",
    tags: ["Python", "DuckDB", "Google Gemini", "NL-to-SQL", "Graph Queries"],
    image: "",
    imageAlt: "",
    link: "",
    sections: [
      {
        heading: "NL-to-Graph Query Interface",
        body: "Translating plain English questions into structured graph queries against KG-Microbe — a knowledge graph spanning microbial phenotypes, taxonomy, and environmental traits. Users can ask questions without writing database queries."
      },
      {
        heading: "Data Pipelines",
        body: "Engineered Python pipelines to ingest, validate, and transform biological datasets into graph-structured formats, applying modular design and version control to a production scientific codebase."
      }
    ]
  },
  {
    title: "SolShield",
    titleItalic: "— HackMerced XI",
    yap: "48 hours, 3 people, no sleep",
    desc: "Led a 3-person team to design and ship a non-custodial Solana USDC web wallet in 48 hours. Handles keypair generation, real-time balance fetching, SPL token transfers, and automatic Associated Token Account creation for recipients.",
    tags: ["Next.js · React", "Solana / web3.js", "SPL Token", "MongoDB", "Tailwind CSS"],
    image: "",
    imageAlt: "",
    link: "https://github.com/IsaacPuah/Merced-Hack-XI-",
    sections: [
      {
        heading: "Smart Transfers",
        body: "Automatically detects whether a recipient has an Associated Token Account for USDC and creates one on the fly if not — preventing the most common failure mode when sending tokens to new wallets."
      },
      {
        heading: "Backend & Auth",
        body: "Designed REST API routes in Next.js App Router with middleware-based route protection, backed by MongoDB via Mongoose for user and contact management."
      }
    ]
  },
  {
    title: "CalSol Solar Racing",
    titleItalic: "— Excalibur Firmware",
    yap: "the steering wheel talks to everything",
    desc: "Electrical team member on UC Berkeley's Cal Sol Solar Racing Team (Sep 2025 – Jun 2026), building embedded firmware and PCB hardware for Excalibur, the team's solar car. I was responsible for the steering wheel electronics and the multi-protocol vehicle communication layer.",
    tags: ["C/C++", "ESP32", "CAN Bus", "I2C", "KiCad", "PlatformIO"],
    image: "",
    imageAlt: "",
    steer: true,
    wheel: "images/f1-wheel-cut.png",
    wheelAlt: "Formula 1 style racing steering wheel",
    images: [
      { src: "images/layout.webp", alt: "PCB layout" },
      { src: "images/schematic.webp", alt: "PCB schematic" }
    ],
    link: "https://github.com/CalSol/Excalibur-FW",
    sections: [
      {
        heading: "Firmware",
        body: "Developed embedded C/C++ firmware for ESP32 implementing real-time motor control and a multi-protocol communication layer — CAN bus interfacing with 6+ vehicle subsystems (BMS, HVPDB, LVPDB, lights, sensors, pedals) and I2C for onboard sensor integration."
      },
      {
        heading: "PCB Design",
        body: "Iterated through multiple PCB revisions in KiCad, collaborating with the mechanical team to meet steering wheel shell constraints. Designed signal integrity measures including decoupling capacitors across the power distribution network."
      }
    ]
  },
  {
    title: "F1 Podium",
    titleItalic: "Predictor",
    yap: "box box.",
    desc: "A machine learning model that predicts a driver's probability of finishing on the podium given their grid position, team, and circuit. Trained on historical race data and served through an interactive Streamlit dashboard.",
    tags: ["Python", "scikit-learn", "Streamlit", "pandas"],
    image: "images/f1_podium.webp",
    imageAlt: "F1 Podium Predictor screenshot",
    link: "",
    sections: [
      {
        heading: "Model",
        body: "Takes grid position, constructor, and circuit as inputs and outputs a podium probability score. Trained on multiple seasons of race results, with team performance weighted to reflect recent competitiveness."
      }
    ]
  }
  // — Add new projects below this line —
  // {
  //   title: "Project Title",
  //   titleItalic: "Subtitle",
  //   desc: "One paragraph overview.",
  //   tags: ["Tag 1", "Tag 2"],
  //   image: "images/yourimage.jpg",   // or "" for no image
  //   imageAlt: "Image description",
  //   link: "https://github.com/...", // or "" for no link
  //   sections: [
  //     { heading: "Section Title", body: "Detail paragraph." }  // process: true shows it outside the fold
  //   ],
  //   // optional extras:
  //   kind: "research",                    // lists it under Research instead of Projects
  //   when: "CS 152 · Fall 2026",          // small line under the card number; " · " splits lines
  //   figures: [{ src, alt, caption, full, side }],  // full = larger copy to open; side = caption beside a tall image
  //   ladder: { caption, steps: [{ label, value, shown }] }, // cumulative speedups; shown overrides the printed number
  //   table: { caption, head: ["Label", "Num"], rows: [["Row", "1.0"]] },
  //   widget: { src, title, label, caption } // an interactive page from widgets/, framed in the card behind a toggle
  //   accent: "#44AA99",                    // colours this card's ladder and table (Paul Tol's muted scheme)
  //   (table.highlight: row index to mark as the best result)
  // }
];
