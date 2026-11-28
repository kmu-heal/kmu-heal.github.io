/* ═══════════════════════════════════════════════════════════════════════
   HEAL Lab 홈페이지 — 내용 파일 (data.js)
   ★ 홈페이지 내용은 이 파일만 수정하면 됩니다. index.html 은 건드리지 않아도 됩니다.
   ★ 수정 방법: GitHub 저장소에서 data.js 클릭 → 연필(✏️) 아이콘 → 수정 → "Commit changes"
              → 1~2분 뒤 홈페이지에 반영 (안 보이면 Ctrl+F5 새로고침)

   작성 규칙 (중요)
   - 각 항목은 { ... } 로 감싸고, 항목 끝에는 쉼표(,)를 붙입니다.
   - 글자는 반드시 큰따옴표 "..." 안에 씁니다. 글 안에 큰따옴표가 필요하면 “ ” 를 쓰세요.
   - 줄바꿈은 \n, 기울임은 <i>...</i>, 굵게는 <b>...</b>
   - 목록이 비어 있으면( [] ) 해당 섹션은 홈페이지에서 자동으로 숨겨집니다.
   - 사진/그림: images/ 아래 폴더에 파일을 올리고 "images/폴더/파일명.jpg" 로 적습니다.
       교수·학생 사진 → images/members/   상장 사진 → images/awards/
       갤러리 사진   → images/gallery/   발표·포스터 → images/talks/   연구 그림 → images/research/
   - 사진은 올리기 전에 가로 1400px 이하(상장 1100px 이하), 파일 하나 300KB 이하로 줄이는 것을 권장합니다.
   - 파일명은 영어 소문자·숫자·하이픈만 쓰는 것을 권장합니다 (예: 2026-kiee-award.jpg).
   ═══════════════════════════════════════════════════════════════════════ */

const 내용 = {
  // ▷ Lab identity ───────────────────────────────────
  연구실_약칭: "HEAL",
  연구실_정식명칭: "High Voltage & Electromagnetic Applications Lab",
  소속: "Dept. of Electrical Engineering, Keimyung University",
  홈_한줄설명: "HEAL Lab at Keimyung University studies high-voltage insulation and electromagnetic applications through multiscale, multiphysics modeling validated against experiment — from molecular traps and space charge in polymers to partial discharge, flashover, and the design of next-generation power apparatus.",

  // ▷ NEWS (최신순 — 새 소식을 맨 위에 추가) ─────────────
  //   비어 있으면 홈 화면의 News 섹션과 메뉴가 자동으로 숨겨집니다.
  //   태그 예시: "Publication", "Award", "Project", "Talk", "Members", "Lab"
  //   사진(선택): 사진: "images/gallery/파일명.jpg"
  //   예) { 날짜: "2027.03", 태그: "Award", 내용: "Eunsu Lee received the Best Poster Award at <i>KIEE Spring Conference</i>.", 사진: "" },
  뉴스: [
  ],

  // ▷ RESEARCH ───────────────────────────────────────
  //   연구분야 카드(홈·Research 페이지) → 클릭하면 상세 페이지.
  //   { 아이콘, 제목, 표지(카드 그림), 설명(카드 요약), 소개(상세 첫 문단),
  //     주제: [ { 제목, 설명, 항목:[...], 그림:[ { 이미지, 캡션, 출처 } ] } ], 참고문헌:[...] }
  //   그림 파일은 images/research/ 에 있습니다. 그림이 아직 없으면 그림: [] 로 두면 됩니다.
  //   그림 추가 예) { 이미지: "images/research/streaming-electrification.jpg", 캡션: "설명", 출처: "논문 정보" },
  연구분야_소개: "We study how electric fields, charges, and materials interact inside power equipment — and use that understanding to design better insulation. Our work is organized into four connected areas, all built on coupled multiscale and multiphysics modeling (DFT · charge transport · FEM) validated against experiment.",
  연구분야: [
    { 아이콘: "⚡", 제목: "Insulation Design for Power Apparatus", 표지: "images/research/prv-space-charge.jpg",
      설명: "Electric-field and space-charge design of HVDC cables and joints, GIS/GIL spacers, and converter transformers.",
      소개: "Power apparatus must withstand higher voltages, sustained DC stress, polarity reversal, temperature gradients, and fast-switching PWM waveforms. Under these conditions, charge accumulates inside and on the surface of insulation and distorts the electric field. We build physics-based models of this behavior and use them to design the insulation of key grid and power-electronic equipment.",
      주제: [
        { 제목: "HVDC Cables & Joints",
          설명: "Space charge and field distortion in extruded DC cable insulation (XLPE, recyclable polypropylene) and in multi-dielectric cable joints.",
          항목: [
            "<b>Space-charge dynamics</b> — bipolar charge transport (BCT) modeling under DC, polarity reversal, and radial temperature gradients",
            "<b>Breakdown prediction</b> — modified molecular-chain-displacement (M-MCD) model with an electro-mechanical energy-threshold criterion",
            "<b>Cable joints</b> — interfacial charge between XLPE and EPDM / silicone rubber in multi-layer insulation",
          ],
          그림: [
            { 이미지: "images/research/prv-space-charge.jpg", 캡션: "Simulated space-charge density (left) and electric field (right) in a 200 µm polymer insulator under polarity-reversal voltage with a temperature gradient. Hetero-charge near the hot electrode raises the local field to ~50 kV/mm.", 출처: "M. Kim, Ph.D. dissertation, Kyungpook National University, 2022 (BCT–FEM model)." },
            { 이미지: "images/research/prv-breakdown-mechanism.jpg", 캡션: "Breakdown mechanism under polarity-reversal voltage with a temperature gradient, explained by the M-MCD model: homo- and hetero-charge formation and the lowered electro-mechanical threshold energy at the hot side.", 출처: "M. Kim and S. H. Lee, Polymers, vol. 13, no. 16, 2746, 2021." },
            { 이미지: "images/research/xlpe-epdm-interface.jpg", 캡션: "Multi-dielectric XLPE/EPDM structure (left) and simulated space-charge distribution (right): negative charge accumulates at the interface, as observed in PEA measurements.", 출처: "M. Kim, Ph.D. dissertation, Kyungpook National University, 2022." },
          ] },
        { 제목: "Gas-Insulated Equipment (GIS / GIL Spacers)",
          설명: "Surface charging and flashover of epoxy spacers in DC gas-insulated systems.",
          항목: [
            "<b>Surface charge accumulation</b> — gas ionization, bulk and surface conduction, and diffusion at the gas–solid interface",
            "<b>Spacer design</b> — permittivity-graded (FGM) spacers for electric-field relaxation",
            "<b>Surface flashover</b> — charge-transport-coupled flashover modeling of the gas–solid interface",
          ],
          그림: [] },
        { 제목: "Transformers: Oil–Pressboard Insulation",
          설명: "Discharge propagation and field distribution in oil–pressboard insulation of power and converter transformers.",
          항목: [
            "<b>Oil / solid interfaces</b> — surface and internal discharge propagation at liquid–solid (oil–pressboard) interfaces",
            "<b>Migration–Ohmic model</b> — charge-transport model for conductive solids immersed in insulating liquid",
          ],
          그림: [
            { 이미지: "images/research/oil-pressboard-setup.jpg", 캡션: "Experimental setup for discharge propagation at an oil–pressboard interface under lightning impulse (needle–bar electrodes, image intensifier, PMT).", 출처: "M. Kim, S. H. Kim, S. Kim, and S. H. Lee, IEEE Trans. Magn., vol. 55, no. 9, 2019." },
            { 이미지: "images/research/streamer-simulation.jpg", 캡션: "Measured discharge (top) and simulated electric-field propagation along the liquid–solid interface (bottom).", 출처: "M. Kim, S. H. Kim, S. Kim, and S. H. Lee, IEEE Trans. Magn., vol. 55, no. 9, 2019." },
          ] },
        { 제목: "Streaming Electrification in HVDC Converter Transformers",
          설명: "Charge generation and accumulation by insulating-oil flow in the cooling and insulation system of HVDC converter transformers.",
          항목: [
            "<b>Electric double layer</b> — charge separation at the oil–pressboard / oil–pipe wall interface",
            "<b>Flow-coupled charge transport</b> — numerical analysis of charge density versus flow velocity and pipe diameter",
            "<b>Field superposition</b> — interaction of flow-induced charge with the AC/DC superimposed field of converter transformers",
          ],
          그림: [] },
      ],
      참고문헌: [
        "M. Kim and S. H. Lee, “Numerical analysis of ion flow in one-bipole HVDC transmission line using revised charge injection methods,” <i>IEEE Access</i>, vol. 12, pp. 22573–22581, 2024.",
        "M. Kim and S. H. Lee, “Modified molecular chain displacement analysis employing electro-mechanical threshold energy condition for direct current breakdown of low-density polyethylene,” <i>Polymers</i>, vol. 13, no. 16, 2746, 2021.",
        "M. Kim, S. H. Kim, and S. H. Lee, “Numerical prediction of DC breakdown characteristics in LDPE with current profile as critical index,” <i>IEEE Access</i>, vol. 8, pp. 200051–200062, 2020.",
        "M. Kim, S. H. Kim, and S. H. Lee, “Finite element analysis of the breakdown prediction for LDPE stressed by various ramp rates of DC voltage based on molecular displacement model,” <i>Energies</i>, vol. 13, no. 6, 1320, 2020.",
        "M. Kim, S. H. Kim, S. Kim, and S. H. Lee, “Surface and internal discharge propagation with the liquid-conductive solid interface based on the Migration–Ohmic model,” <i>IEEE Trans. Magn.</i>, vol. 55, no. 9, pp. 1–4, 2019.",
      ] },

    { 아이콘: "🔍", 제목: "Discharge Physics & Diagnosis", 표지: "images/research/needle-plane-pd-model.jpg",
      설명: "Partial discharge, electrical treeing, surface flashover, and acoustic-emission diagnosis — combining measurement, simulation, and physics-informed AI.",
      소개: "Most insulation failures begin as small, local discharges long before breakdown. We simulate how partial discharges start and grow, how they progress into electrical trees and surface flashover, and how they can be detected and located in real equipment.",
      주제: [
        { 제목: "Partial Discharge Modeling",
          설명: "Physics-based simulation of PD in voids, at protrusions, and at multi-dielectric interfaces.",
          항목: [
            "<b>Corona and void PD</b> — fluid models of electrons, positive and negative ions coupled with the electric field",
            "<b>Voltage waveforms</b> — PD behavior under DC, AC, impulse, and high-frequency pulsed (PWM) voltages",
            "<b>Lossy multi-dielectrics</b> — PD at interfaces of insulators with finite conductivity (Migration–Ohmic model)",
          ],
          그림: [
            { 이미지: "images/research/needle-plane-pd-model.jpg", 캡션: "Needle–plane negative-corona model: ionization and drift regions, three charge carriers (electrons, positive and negative ions), and the adaptive FEM mesh near the needle tip.", 출처: "M. Kim and Y. S. Cho, IEEE Trans. Magn., vol. 61, no. 1, 7400704, 2025." },
          ] },
        { 제목: "Electrical Treeing & PD-to-Flashover",
          설명: "How local discharges grow into trees and surface flashover (NRF Core Research project, 2026–2030).",
          항목: [
            "<b>Electrical tree propagation</b> — phase-field simulation of tree growth in polymers and nanocomposites",
            "<b>BCT–phase-field coupling</b> — surface charging, discharge activity, and surface degradation in one model",
            "<b>hPINN inverse analysis</b> — physics-informed neural networks to identify hidden parameters from measurement",
          ],
          그림: [] },
        { 제목: "Acoustic-Emission Diagnosis",
          설명: "Detecting and locating PD sources in rotating machines from multi-sensor AE signals.",
          항목: [
            "<b>AE-based PD detection</b> — measured sensor signals from PD in stator windings",
            "<b>Slot-level localization</b> — data-driven estimation of the PD source slot from event statistics, coherence, and time-delay features",
          ],
          그림: [
            { 이미지: "images/research/ae-waveform.jpg", 캡션: "Measured three-channel AE waveforms from a PD event in a stator (fs = 5 MHz, 1 ms record): continuous, reverberant signals rather than a single clean pulse.", 출처: "HEAL Lab, AE-based PD localization study (2026)." },
          ] },
      ],
      참고문헌: [
        "H. Kang, Y. Kim, M. Kim, and S. H. Lee, “Numerical analysis of partial discharge with lossy multi-dielectric insulator forming Migration–Ohmic model,” <i>IEEE Trans. Magn.</i>, vol. 61, no. 1, 9200104, 2025.",
        "M. Kim and Y. S. Cho, “Numerical analysis for negative discharge under high-frequency pulsed voltage,” <i>IEEE Trans. Magn.</i>, vol. 61, no. 1, 7400704, 2025.",
        "M. Kim, S. H. Kim, and S. H. Lee, “Numerical analysis of surface and internal discharge phenomena at the interface of hetero-dielectric composites based on the Migration–Migration model,” <i>J. Electr. Eng. Technol.</i>, vol. 15, no. 2, pp. 765–771, 2020.",
      ] },

    { 아이콘: "🧪", 제목: "Multiscale Insulation Materials", 표지: "images/research/esp-stabilizers.jpg",
      설명: "Designing insulating polymers and nanocomposites from the molecule up: DFT → charge traps → space charge → breakdown.",
      소개: "Whether an insulating polymer holds or releases charge is decided at the molecular scale, but its consequences appear at the device scale. We connect the two: quantum-chemistry (DFT) calculations reveal charge traps, which feed charge-transport models solved by FEM; microscope images of real materials become simulation domains; and surface-potential and space-charge measurements close the loop.",
      주제: [
        { 제목: "Molecular Design of Voltage Stabilizers (DFT → FEM)",
          설명: "How grafted aromatic groups on polypropylene create deep traps and suppress space charge.",
          항목: [
            "<b>DFT</b> — electrostatic potential, HOMO–LUMO gap, and in-gap trap states of polymer/additive molecules",
            "<b>DFT → FEM coupling</b> — molecular electrostatic potential used as a boundary condition in the charge-transport model",
            "<b>Experimental validation</b> — breakdown strength, volume resistivity, and TSDC trap analysis",
          ],
          그림: [
            { 이미지: "images/research/esp-stabilizers.jpg", 캡션: "DFT electrostatic potential of (a) neat iso-PP and PP grafted with (b) VN, (c) VBP, and (d) DPE voltage stabilizers. Aromatic rings form negative-potential pockets that localize charge.", 출처: "N. M. bin Normansah, …, M. Kim, S. Yu, Adv. Funct. Mater., vol. 36, no. 30, e20505, 2026." },
            { 이미지: "images/research/scfem.jpg", 캡션: "FEM simulation of hole space-charge transport (0.1–20 ms) in polypropylene grafted with VN, DPE, and VBP.", 출처: "N. M. bin Normansah, …, M. Kim, S. Yu, Adv. Funct. Mater., vol. 36, no. 30, e20505, 2026." },
          ] },
        { 제목: "Image-Based Modeling of Nanocomposites & Blends",
          설명: "TEM/SEM images of real materials converted into simulation domains.",
          항목: [
            "<b>Image → geometry</b> — digitization, binarization, and meshing of TEM/SEM micrographs with interface layers",
            "<b>PP/elastomer blends</b> — how domain morphology controls space charge and breakdown",
            "<b>Nanocomposites</b> — interface-dominated charge transport, field distribution, and breakdown strength",
          ],
          그림: [
            { 이미지: "images/research/tem-based-modeling.jpg", 캡션: "Numerical analysis based on TEM images: digitization, image processing, binarization, and the resulting field / flux distribution through a nanocomposite.", 출처: "M. Kim, research plan (image-based nanocomposite model)." },
            { 이미지: "images/research/pp-poe-sem-mesh.jpg", 캡션: "From SEM image to simulation: the PP/POE blend microstructure (33 × 33 µm²) converted into a 2D geometry with interface layers and an adaptive mesh.", 출처: "O. U. Lee, …, M. Kim, S. Yu, Polym. Degrad. Stab., vol. 234, 111223, 2025." },
            { 이미지: "images/research/pp-poe-space-charge.jpg", 캡션: "Space-charge distribution in the PP/POE blend over time under 50 kV/mm.", 출처: "O. U. Lee, …, M. Kim, S. Yu, Polym. Degrad. Stab., vol. 234, 111223, 2025." },
          ] },
        { 제목: "Trap Characterization, Aging & Breakdown",
          설명: "Measuring and modeling how traps evolve with aging and how they set breakdown strength.",
          항목: [
            "<b>Surface potential decay</b> — in-house corona-charging / Kelvin-probe system to extract trap energy and density",
            "<b>Aging-induced traps</b> — deep-trap energy and density changes after thermal aging and their effect on breakdown",
            "<b>Nanocomposites</b> — trap-depth evaluation in epoxy/SiO₂ and polypropylene nanocomposites",
          ],
          그림: [
            { 이미지: "images/research/surface-potential-system.jpg", 캡션: "Surface-potential measurement system built for trap analysis: XY stage, Kelvin probe, and charging needle electrode above the polymeric insulator.", 출처: "M. Kim, Ph.D. dissertation, Kyungpook National University, 2022." },
            { 이미지: "images/research/surface-potential-trap.jpg", 캡션: "Measured surface-potential decay of XLPE compared with the numerical model (top), and the extracted hole-trap energy distribution showing shallow (0.96 eV) and deep (1.06 eV) traps (bottom).", 출처: "M. Kim, Ph.D. dissertation, Kyungpook National University, 2022." },
            { 이미지: "images/research/aged-breakdown-trap.jpg", 캡션: "Calculated breakdown strength of LDPE versus relative deep-trap density for different deep-trap energies: thermal aging lowers breakdown strength to ~95% (experiment: ~93%).", 출처: "M. Kim and S. H. Lee, Electrical Engineering, vol. 108, 16, 2026." },
          ] },
      ],
      참고문헌: [
        "N. M. bin Normansah, T. Kwon, H. Kim, S. K. Hong, S. W. Lee, S. H. Lee, I. S. Kwon, M. Kozako, M. Kim, and S. Yu, “Melt grafting of geometry-tailored voltage stabilizers for high-performance polypropylene insulation,” <i>Adv. Funct. Mater.</i>, vol. 36, no. 30, e20505, 2026.",
        "M. Kim and S. H. Lee, “Aging-induced trap evolution and breakdown strength in LDPE: numerical modeling approach,” <i>Electrical Engineering</i>, vol. 108, 16, 2026.",
        "O. U. Lee, T. Kwon, N. M. bin Normansah, …, M. Kim, and S. Yu, “Morphological effect on high-voltage insulation properties in polypropylene/elastomer binary blends: An experimental and simulation study,” <i>Polym. Degrad. Stab.</i>, vol. 234, 111223, 2025.",
        "O. Lee, D. K. Kim, H. Kim, …, M. Kim, M. Kozako, and S. Yu, “Improving the high-voltage insulation properties of polypropylene by introducing trace addition of polyvinylidene fluoride: An experimental and simulation study,” <i>Compos. Sci. Technol.</i>, vol. 259, 110939, 2025.",
        "T. Kwon, …, M. Kim, …, and S. Yu, “Polypropylene nanocomposites doped with carbon nanohorns for high-voltage power cable insulation applications,” <i>Adv. Compos. Hybrid Mater.</i>, vol. 6, no. 5, 167, 2023.",
      ] },

    { 아이콘: "🧲", 제목: "Electromagnetic Applications", 표지: "images/research/dep.jpg",
      설명: "Dielectrophoresis and electrohydrodynamics, electrostatic fields for plant cultivation, and electromagnetic force in matter and machines.",
      소개: "The same multiphysics tools that describe insulation also explain how electric and magnetic fields move particles and fluids, act on living systems, and push on matter.",
      주제: [
        { 제목: "Electrohydrodynamics & Dielectrophoresis",
          설명: "Electric fields coupled with fluid flow and particle motion to transport, separate, levitate, and trap particles.",
          항목: [
            "<b>DEP / traveling-wave DEP</b> — particle transport with parallel electrode arrays",
            "<b>Levitation & trapping</b> — negative DEP for particle levitation, ring electrodes for trapping",
            "<b>Coupled simulation</b> — electric field, flow, and particle trajectories verified against analytical solutions and experiments",
          ],
          그림: [
            { 이미지: "images/research/dep.jpg", 캡션: "Parallel-electrode traveling-wave DEP system (left) and simulated particle motion driven by a traveling electric field (right).", 출처: "M. Kim, M.S. thesis, Kyungpook National University." },
            { 이미지: "images/research/dep-levitation.jpg", 캡션: "Particle levitation by negative DEP: separated three-region mesh (left) and simulated particle position above the parallel electrodes (right).", 출처: "M. Kim, M.S. thesis, Kyungpook National University." },
            { 이미지: "images/research/dep-ring-trapping.jpg", 캡션: "Particle trapping with a ring-electrode system: analysis model with gravity, drag, and DEP forces (top) and the simulated trajectory settling at the levitation height (bottom).", 출처: "M. Kim, M.S. thesis, Kyungpook National University." },
          ] },
        { 제목: "Electrostatic Fields for Plant Cultivation",
          설명: "How electrostatic fields applied in controlled-environment cultivation are actually received by plants.",
          항목: [
            "<b>Canopy field analysis</b> — local electric field on plant surfaces versus the nominal field (V/d) between electrodes",
            "<b>Exposure (dose) metrics</b> — field-exposure indicators that account for plant shape, planting density, and growth over time",
            "<b>Corona & leakage current</b> — conditions for leaf-tip corona and separation of pure electrostatic effects from ion and current effects",
          ],
          그림: [
            { 이미지: "images/research/plant-canopy-field.jpg", 캡션: "Electric field around a grounded model plant between parallel electrodes at the same nominal field E₀ = V/d = 10.26 kV/m. When the electrode gap approaches the plant height (left), the field above the canopy far exceeds E₀ — the nominal field alone is not an adequate exposure metric.", 출처: "HEAL Lab (2D electrostatic simulation, illustrative plant geometry)." },
          ] },
        { 제목: "Electromagnetic Force & Electric Machines",
          설명: "Not only the total force on an object, but how the force is distributed inside matter — the key to deformation, vibration, and stress in motors and actuators.",
          항목: [
            "<b>Maxwell stress tensor in matter</b> — comparing force formulations and evaluating surface / body-force density",
            "<b>Virtual air gap (VAG)</b> — evaluating forces through an infinitesimal gap",
            "<b>Motor multiphysics</b> — coupled electromagnetic–thermal–mechanical analysis and design of electric motors (industry collaboration)",
          ],
          그림: [
            { 이미지: "images/research/em-force-mst.jpg", 캡션: "Magnetic body (µr = 5) in a uniform field: magnetic flux lines and the surface force density evaluated from the Maxwell stress tensor (red arrows). The body is pulled along the field direction at its poles — the local force distribution, not just the total force, governs deformation and vibration.", 출처: "HEAL Lab (analytical solution, illustrative)." },
          ] },
      ],
      참고문헌: [
        "S. H. Kim, D. Patel, Y. Jeong, M. Kim, S. H. Lee, J. H. Kim, and S. Choi, “7 T niobium-titanium-based persistent-mode superconducting magnet for an electron beam ion source,” <i>IEEE Access</i>, vol. 10, pp. 14731–14738, 2022.",
        "S. H. Kim, D. Patel, M. Maeda, M. Kim, S. H. Lee, S. Choi, and J. H. Kim, “Fundamental insight in the design of multifilament MgB₂ joint for boosting the persistent-mode operation,” <i>Supercond. Sci. Technol.</i>, vol. 34, no. 12, 125003, 2021.",
        "M. Kim, S. H. Kim, and S. H. Lee, “Analysis of dielectrophoretic force on microparticles in a dielectric medium using FEM,” <i>Proc. KIEE Conf.</i>, pp. 51–53, 2017 (in Korean).",
      ] },
  ],

  // ▷ COLLABORATORS — 현재 사용하지 않음 (비어 있으면 홈 화면에서 자동으로 숨겨집니다)
  //   다시 쓰려면: { 이름: "기관 이름", 분류: "Domestic"(또는 "International"/"Industry"), 로고: "", 링크: "https://..." },
  협력기관: [],

  // ▷ PROJECTS (게시판) — 최신순. 금액은 공개하지 않음.
  //   기간: 과제 전체 기간, 상태: "Ongoing" / "Completed" / "Starts 2027.03" 등 (제목 아래 배지로 표시)
  프로젝트: [
    { 제목: "Space-Charge Accumulation under DC Pre-Stress and Discharge Inception Characteristics at Composite-Insulation Interfaces of Power Apparatus",
      한글제목: "DC 스트레스 사전인가에 따른 공간전하 축적 및 전력기기 복합절연 계면의 방전 개시 특성 연구",
      기간: "2026.12 – 2027.11", 상태: "Starts Dec. 2026", 지원: "Keimyung University (New Faculty Research Grant)", 이미지: "",
      내용: "This project investigates how DC pre-stress (voltage history applied before service or testing) changes space-charge accumulation in the composite insulation of power apparatus, and how the resulting field distortion at insulation interfaces affects discharge inception.\n\nApproach:\n• Bipolar charge transport (BCT) modeling of charge injection, trapping, and transport under DC pre-stress\n• Analysis of field distortion at multi-dielectric interfaces\n• Evaluation of discharge inception characteristics at composite-insulation interfaces\n• Comparison with space-charge and conduction-current measurements" },
    { 제목: "Elucidating the PD-to-Flashover Progression Mechanism on Insulation Surfaces of Next-Generation Power Apparatus via Multiphysics (BCT–Phase-Field) and hPINN Inverse Analysis",
      한글제목: "다중물리(BCT-위상장) 및 hPINN 역해석 융합 기반 차세대 전력기기 절연재 표면의 PD-to-Flashover 진전 메커니즘 규명",
      기간: "2026.09 – 2030.08 (4 years)", 상태: "Ongoing", 지원: "National Research Foundation of Korea (NRF), Ministry of Science and ICT — Core Research Program (Basic Research B)", 이미지: "",
      내용: "Surface partial discharge (PD) on solid insulation can evolve into a full flashover, but the progression mechanism is difficult to observe directly. This project combines physics-based simulation with physics-informed machine learning to reveal it.\n\nApproach:\n• Coupled bipolar charge transport (BCT) and phase-field modeling of surface charging, PD activity, and degradation of insulation surfaces\n• hPINN (physics-informed neural network) inverse analysis to identify hidden material and discharge parameters from measurement\n• Validation against PD and surface-charge measurements\n\nExpected outcome: a predictive framework for the PD-to-flashover transition that supports insulation design of next-generation power apparatus." },
    { 제목: "Technical Consulting on the Analysis and Design of Multiphysics Phenomena in Electric Motors",
      한글제목: "모터 관련 복합물리현상의 해석 및 설계에 관한 기술자문",
      기간: "2026.09 – 2028.08", 상태: "Ongoing", 지원: "Comotech Co., Ltd. (industry)", 이미지: "",
      내용: "Industry collaboration providing technical consulting on coupled electromagnetic, thermal, and mechanical (multiphysics) analysis and design of electric motors." },
  ],

  // ▷ AWARDS — 최신순 (새 수상을 맨 위에 추가)
  //   사진(선택): 상장/수상 사진을 images/awards/ 에 올리고 경로를 적으면 썸네일이 표시되고,
  //              클릭하면 크게 보입니다. 사진이 없으면 사진: "" 로 두거나 생략하세요.
  //   예) { 연도: "2027", 수상명: "Best Paper Award, KIEE Summer Conference", 수상자: "Sewon Jung", 사진: "images/awards/2027-kiee-sewon.jpg" },
  수상: [
    { 연도: "2026", 수상명: "Excellent Paper Award, 2026 KIEE Electrical Materials & Applications Division Autumn Conference — “Image-based model for the thermo-electrical behavior of polymer composites” (고분자 복합재료의 열-전기적 거동에 관한 이미지 기반 모델)", 수상자: "Minhee Kim, I. S. Kwon, S. Yu (KERI)", 사진: "images/awards/2026-kiee-materials-autumn-image-model.jpg" },
    { 연도: "2026", 수상명: "Excellent Paper Award (KOEN President’s Award), The 57th KIEE Summer Conference — “Analysis of space-charge behavior in polypropylene for HVDC via DFT- and FEM-based multiscale simulation” (DFT 및 유한요소법 기반 다중 스케일 해석을 통한 HVDC용 폴리프로필렌의 공간 전하 거동 분석)", 수상자: "S. Yu, I. S. Kwon (KERI), Minhee Kim", 사진: "images/awards/2026-kiee-summer-koen-award.jpg" },
    { 연도: "2026", 수상명: "Paper Award, The 57th KIEE Summer Conference — “Analysis of space-charge behavior in polypropylene for HVDC via DFT- and FEM-based multiscale simulation” (DFT 및 유한요소법 기반 다중 스케일 해석을 통한 HVDC용 폴리프로필렌의 공간 전하 거동 분석)", 수상자: "S. Yu, I. S. Kwon (KERI), Minhee Kim", 사진: "images/awards/2026-kiee-summer-paper-award.jpg" },
    { 연도: "2026", 수상명: "Excellent Paper Award, 2026 KIEE Electrical Materials & Applications Division Autumn Conference — “Evaluation method of charge-trap depth in epoxy/SiO₂ nanocomposites” (에폭시/SiO₂ 나노복합재료의 전하 트랩 깊이 평가 방법), joint work with Chungbuk National University", 수상자: "C. Cheon, Y. Ham, D. Koo, D. Kwon, M. Kim (CBNU), Minhee Kim", 사진: "images/awards/2026-kiee-materials-autumn-paper.jpg" },
    { 연도: "2026", 수상명: "Paper Award, KIEE Daegu–Gyeongbuk Branch (2026 KIEE & KIIEE Daegu–Gyeongbuk Conference) — “Numerical analysis of space-charge accumulation and local field distortion in polypropylene insulating films with voltage rise time” (전압 상승시간에 따른 폴리프로필렌 절연필름의 공간전하 축적 및 국부 전계왜곡 수치해석)", 수상자: "Yejin Lee, Eunsu Lee, Junbeom Kim, Sewon Jung, Minhee Kim", 사진: "images/awards/2026-kiee-dg-paper-award.jpg" },
    { 연도: "2026", 수상명: "Paper Award, KIIEE Daegu–Gyeongbuk Branch (2026 KIEE & KIIEE Daegu–Gyeongbuk Conference) — “Numerical analysis of streaming electrification of transformer insulating oil with flow velocity and pipe diameter” (유속 및 배관 직경 변화에 따른 변압기 절연유의 유동대전 특성 수치해석)", 수상자: "Sewon Jung, Eunsu Lee, Junbeom Kim, Yejin Lee, Minhee Kim", 사진: "images/awards/2026-kiiee-dg-paper-award.jpg" },
    { 연도: "2024", 수상명: "Excellent Paper Award (LH President’s Award), The 55th KIEE Summer Conference — “Numerical analysis of gas discharge phenomena under high-frequency power sources” (고주파 전원에서의 기체 방전 현상에 대한 수치해석 분석)", 수상자: "Minhee Kim, J. Son, Y. S. Cho (KERI)", 사진: "images/awards/2024-kiee-summer-lh-award.jpg" },
    { 연도: "2022", 수상명: "Outstanding Paper Award, Graduate School of Electronic and Electrical Engineering, Kyungpook National University — “Modified molecular chain displacement analysis employing electro-mechanical threshold energy condition for direct current breakdown of low-density polyethylene”", 수상자: "Minhee Kim", 사진: "images/awards/2022-knu-outstanding-paper.jpg" },
    { 연도: "2021", 수상명: "Excellent Paper Award, KIEE Electrical Materials & Applications Division Autumn Conference — “Numerical study on insulation-performance degradation with aging of polymeric insulators” (고분자 절연물의 열화에 따른 절연성능 저하에 대한 수치 해석적 연구)", 수상자: "Minhee Kim", 사진: "images/awards/2021-kiee-materials-autumn-paper.jpg" },
    { 연도: "2021", 수상명: "Japan–Korea Young Researcher Exchange Program Award, Technical Committee of Dielectrics and Electrical Insulation, IEEJ — “Numerical analysis of electrical properties of polymer insulators with quantum chemistry calculations”", 수상자: "Minhee Kim", 사진: "images/awards/2021-ieej-japan-korea-young-researcher.jpg" },
    { 연도: "2021", 수상명: "Paper Award, The 52nd KIEE Summer Conference — “Analysis of electrical properties of polymeric insulators using quantum chemistry calculations” (양자화학 계산을 적용한 고분자 절연물의 전기적 특성 분석)", 수상자: "Minhee Kim", 사진: "images/awards/2021-kiee-summer-paper.jpg" },
    { 연도: "2021", 수상명: "Excellence Award, Graduate Student Paper Session, The 52nd KIEE Summer Conference — “Analysis of surface charge decay of polymeric insulators using numerical analysis” (수치해석을 이용한 고분자 절연물의 표면전하 감쇠현상 분석)", 수상자: "Minhee Kim", 사진: "images/awards/2021-kiee-summer-graduate-excellence.jpg" },
    { 연도: "2020", 수상명: "Global Competency Enhancement Program (Global Ph.D. Fellowship top 10%), NRF", 수상자: "Minhee Kim" },
    { 연도: "2020", 수상명: "Excellence Award, Graduate Student Paper Session, The 51st KIEE Summer Conference — “Temperature-dependent breakdown analysis of polymeric insulators based on numerical analysis” (수치해석 기반의 고분자 절연물에서의 온도에 따른 절연파괴 분석)", 수상자: "Minhee Kim", 사진: "images/awards/2020-kiee-summer-graduate-excellence.jpg" },
    { 연도: "2019", 수상명: "Global Ph.D. Fellowship, Ministry of Education / National Research Foundation of Korea (NRF)", 수상자: "Minhee Kim", 사진: "images/awards/2019-global-phd-fellowship.jpg" },
    { 연도: "2019", 수상명: "Research Scholarship, Brain Korea (BK) 21 Plus Project", 수상자: "Minhee Kim" },
  ],

  // ▷ MEMBERS ────────────────────────────────────────
  교수: [
    { 이름: "Minhee Kim", 한글이름: "김민희", 직함: "Assistant Professor · Principal Investigator", 설명: "Dept. of Electrical Engineering, Keimyung University", 이메일: "minnie90@kmu.ac.kr", 사진: "images/members/minhee-kim.jpg",
      구글스칼라: "https://scholar.google.com/citations?user=XKpCHeEAAAAJ&hl=en",
      ORCID: "" },
  ],
  교수_경력: [
    "Assistant Professor, Dept. of Electrical Engineering, Keimyung University (2026.03 – present)",
    "Senior Researcher, Eco-Friendly Power Apparatus Research Center, Korea Electrotechnology Research Institute (KERI) (2023.07 – 2026.02)",
    "Staff Engineer (CL3), Smart Device Team, Samsung Research, Samsung Electronics (2022.09 – 2023.07)",
    "Postdoctoral Researcher, BK21 FOUR, KNU Electronics and Electrical Engineering Advancement Institute (2022.03 – 2022.08)",
  ],
  교수_학력: [
    "Ph.D. in Electrical Engineering, Kyungpook National University (2022) — Thesis: “Electric breakdown prediction with space charge dynamics for polymeric insulators” (Advisor: Prof. Se-Hee Lee)",
    "M.S. in Electrical Engineering, Kyungpook National University — Thesis: “Dielectrophoretic characteristics of dielectric body under electric field” (Advisor: Prof. Se-Hee Lee)",
    "B.S. in Physics, Sungkyunkwan University (2012)",
  ],
  교수_연구관심: [
    "Insulation performance evaluation and design of electrical materials — space charge, DC breakdown, and multiscale (DFT–FEM) modeling of polymeric and nanocomposite insulators",
    "Power apparatus under high-voltage / high-power conditions — surface charge and flashover of HVDC GIS spacers, partial discharge under DC/AC/PWM, coupled electric–thermal–fluid analysis",
    "Multiphysics problems in electromagnetics — dielectrophoresis (EHD), coupled thermal–electromagnetic–mechanical analysis, electromagnetic force in matter",
    "Tools — COMSOL Multiphysics, ANSYS, MATLAB, Mathematica, pSeven, Gaussian, Quantum ESPRESSO · Python, C",
  ],
  // 학생 추가: 사진을 images/members/ 에 올리고 아래 형식으로 한 줄 추가 (비어 있는 그룹은 자동 숨김)
  //   { 이름: "Gildong Hong", 한글이름: "홍길동", 직함: "M.S. Student", 연구관심: "Space charge in PP insulation", 이메일: "", 사진: "images/members/gildong-hong.jpg" },
  //   졸업/진학 시: 해당 줄을 지우고 아래 '졸업생' 에 기록
  박사과정: [],
  석사과정: [],
  학부생: [
    // 한글 가나다순. 연구관심: "" 안에 영어로 적으면 사진 아래에 "Research interest" 로 표시됩니다.
    { 이름: "Junbeom Kim", 한글이름: "김준범", 직함: "Undergraduate Researcher", 연구관심: "Partial discharge in voids under DC voltage", 이메일: "", 사진: "images/members/junbeom-kim.jpg" },
    { 이름: "Yejin Lee",   한글이름: "이예진", 직함: "Undergraduate Researcher", 연구관심: "Space-charge dynamics in HVDC cable insulation", 이메일: "", 사진: "images/members/yejin-lee.jpg" },
    { 이름: "Eunsu Lee",   한글이름: "이은수", 직함: "Undergraduate Researcher", 연구관심: "Streaming electrification in HVDC converter transformers", 이메일: "", 사진: "images/members/eunsu-lee.jpg" },
    { 이름: "Sewon Jung",  한글이름: "정세원", 직함: "Undergraduate Researcher", 연구관심: "Streaming electrification in HVDC converter transformers", 이메일: "", 사진: "images/members/sewon-jung.jpg" },
  ],
  졸업생: "",   // 예: "Name (M.S. 2028, now at ○○○)"

  // ▷ 멤버 진화 단계 (Researchers 페이지 위쪽 배너 + 그룹 제목 + 사진 배지에 표시)
  //   아이콘은 순서대로 새싹(1) → 꽃봉오리(2) → 라플레시아 꽃(3) 픽셀 그림. 별명·설명은 자유롭게 수정 가능.
  멤버_진화: [
    { 그룹: "학부생",   단계: "Lv.1", 별명: "뚜벅초",     영문: "Undergraduate" },
    { 그룹: "석사과정", 단계: "Lv.2", 별명: "냄새꼬",     영문: "M.S. Student" },
    { 그룹: "박사과정", 단계: "Lv.3", 별명: "라플레시아", 영문: "Ph.D. Student" },
  ],

  // ▷ PUBLICATIONS 공통 규칙 ─────────────────────────
  //   * 저자 이름 중 아래 '연구실_구성원' 에 있는 이름은 홈페이지에서 자동으로 색이 다르게(굵게) 표시됩니다.
  //     새 학생이 들어오면 논문에 쓰는 이름 표기(예: "G. Hong")를 여기에 추가하세요.
  //   * 저자 뒤의 * 는 교신저자 표시입니다 (예: "M. Kim*").
  //   * 역할 배지(First Author / Corresponding / Co-author)는 저자 순서와 * 표시로 자동 계산됩니다.
  //     자동 계산과 다르게 표시하고 싶으면 그 논문에 역할: "Co-first Author" 처럼 직접 적으면 됩니다.
  //   * 같은 표기(예: M. Kim)의 외부 저자는 "M. Kim (CBNU)"처럼 괄호로 소속을 붙이면 강조되지 않습니다.
  연구실_구성원: ["M. Kim", "Y. Lee", "E. Lee", "J. Kim", "S. Jung"],

  // ▷ IN PROGRESS (투고·심사 중). * = 교신저자
  투고중: [
    { 연도: "2026", 제목: "Maleic Anhydride-Compatibilized Succinonitrile as a Dipolar Additive for Polypropylene-Based Power Cable Insulation", 저자: "N. M. bin Normansah, S. K. Hong, M. Jo, Y. C. Ha, I. S. Kwon, M. Kim*, S. Yu*", 출처: "Under review.", IF: "Under review" },
    { 연도: "2026", 제목: "Copper-Catalyzed Degradation of Polypropylene Insulation under DC Electric Field: From Interfacial Oxidation to Bulk Deterioration", 저자: "N. M. bin Normansah, T. Kwon, S. K. Hong, M. Jo, S. W. Lee, M. Kim*, I. S. Kwon, S. Yu*", 출처: "Under review.", IF: "Under review" },
    { 연도: "2026", 제목: "Segregation-Driven Thermal Pathways and Electrical Responses in Biphasic Polypropylene Composites for Power Cable Insulation", 저자: "S. K. Hong, N. M. bin Normansah, O. Lee, C. B. Kim, M. Jo, I. S. Kwon, M. Kozako, M. Kim*, S. Yu*", 출처: "Under review.", IF: "Under review" },
  ],

  // ▷ JOURNAL PUBLICATIONS (최신순). DOI 를 넣으면 "DOI ↗" 링크가 생깁니다.
  //   게재 확정 시: 위 '투고중' 에서 해당 항목을 잘라내 이 목록 맨 위에 붙이고, IF 칸은 지우고 DOI 를 적으세요.
  논문: [
    { 연도: "2026", 제목: "Melt Grafting of Geometry-Tailored Voltage Stabilizers for High-Performance Polypropylene Insulation", 저자: "N. M. bin Normansah, T. Kwon, H. Kim, S. K. Hong, S. W. Lee, S. H. Lee, I. S. Kwon, M. Kozako, M. Kim, S. Yu", 출처: "Advanced Functional Materials, 36(30), e20505, 2026.", DOI: "10.1002/adfm.202520505" },
    { 연도: "2026", 제목: "Aging-Induced Trap Evolution and Breakdown Strength in LDPE: Numerical Modeling Approach", 저자: "M. Kim, S. H. Lee", 출처: "Electrical Engineering, 108(1), 16, 2026.", DOI: "10.1007/s00202-025-03348-5" },
    { 연도: "2025", 제목: "Morphological Effect on High-Voltage Insulation Properties in Polypropylene/Elastomer Binary Blends: An Experimental and Simulation Study", 저자: "O. U. Lee, T. Kwon, N. M. bin Normansah, D. K. Kim, Y. J. Kwon, M. J. Kim, D. H. Lee, I. S. Kwon, Y. Eom, H. Kim, M. Kozako, M. Kim*, S. Yu", 출처: "Polymer Degradation and Stability, 234, 111223, 2025.", DOI: "10.1016/j.polymdegradstab.2025.111223" },
    { 연도: "2025", 제목: "Improving the High-Voltage Insulation Properties of Polypropylene by Introducing Trace Addition of Polyvinylidene Fluoride: An Experimental and Simulation Study", 저자: "O. Lee, D. K. Kim, H. Kim, S. H. Lee, T. Kwon, I. S. Kwon, K. Shinozaki, M. Hikita, J. H. Lee, D. H. Lee, M. Kim*, M. Kozako, S. Yu", 출처: "Composites Science and Technology, 259, 110939, 2025.", DOI: "10.1016/j.compscitech.2024.110939" },
    { 연도: "2025", 제목: "Numerical Analysis of Partial Discharge With Lossy Multi-Dielectric Insulator Forming Migration–Ohmic Model", 저자: "H. Kang, Y. Kim, M. Kim, S. H. Lee", 출처: "IEEE Transactions on Magnetics, 61(1), 9200104, 2025.", DOI: "10.1109/TMAG.2024.3498946" },
    { 연도: "2025", 제목: "Numerical Analysis for Negative Discharge Under High-Frequency Pulsed Voltage", 저자: "M. Kim, Y. S. Cho", 출처: "IEEE Transactions on Magnetics, 61(1), 7400704, 2025.", DOI: "10.1109/TMAG.2024.3496719" },
    { 연도: "2024", 제목: "Numerical Analysis of Ion Flow in One-Bipole HVDC Transmission Line Using Revised Charge Injection Methods", 저자: "M. Kim, S. H. Lee", 출처: "IEEE Access, 12, 22573–22581, 2024.", DOI: "10.1109/ACCESS.2024.3361937" },
    { 연도: "2023", 제목: "Polypropylene Nanocomposites Doped with Carbon Nanohorns for High-Voltage Power Cable Insulation Applications", 저자: "T. Kwon, S. H. Lee, J. H. Kim, S. K. Hong, Minji Kim, M. Kim, D. K. Kim, I. J. Kim, J. Song, D. H. Lee, J. H. Lee, Y. Eom, C. M. Yang, S. Yu", 출처: "Advanced Composites and Hybrid Materials, 6(5), 167, 2023.", DOI: "10.1007/s42114-023-00746-w" },
    { 연도: "2022", 제목: "7 T Niobium-Titanium-Based Persistent-Mode Superconducting Magnet for an Electron Beam Ion Source", 저자: "S. H. Kim, D. Patel, Y. Jeong, M. Kim, S. H. Lee, J. H. Kim, S. Choi", 출처: "IEEE Access, 10, 14731–14738, 2022.", DOI: "10.1109/ACCESS.2022.3147589" },
    { 연도: "2021", 제목: "Fundamental Insight in the Design of Multifilament MgB₂ Joint for Boosting the Persistent-Mode Operation", 저자: "S. H. Kim, D. Patel, M. Maeda, M. Kim, S. H. Lee, S. Choi, J. H. Kim", 출처: "Superconductor Science and Technology, 34(12), 125003, 2021.", DOI: "10.1088/1361-6668/ac2ff1" },
    { 연도: "2021", 제목: "Modified Molecular Chain Displacement Analysis Employing Electro-Mechanical Threshold Energy Condition for Direct Current Breakdown of Low-Density Polyethylene", 저자: "M. Kim, S. H. Lee", 출처: "Polymers, 13(16), 2746, 2021.", DOI: "10.3390/polym13162746" },
    { 연도: "2020", 제목: "Numerical Prediction of DC Breakdown Characteristics in LDPE With Current Profile as Critical Index", 저자: "M. Kim, S. H. Kim, S. H. Lee", 출처: "IEEE Access, 8, 200051–200062, 2020.", DOI: "10.1109/ACCESS.2020.3035445" },
    { 연도: "2020", 제목: "Finite Element Analysis of the Breakdown Prediction for LDPE Stressed by Various Ramp Rates of DC Voltage Based on Molecular Displacement Model", 저자: "M. Kim, S. H. Kim, S. H. Lee", 출처: "Energies, 13(6), 1320, 2020.", DOI: "10.3390/en13061320" },
    { 연도: "2020", 제목: "Numerical Analysis of Surface and Internal Discharge Phenomena at the Interface of Hetero-Dielectric Composites Based on the Migration–Migration Model", 저자: "M. Kim, S. H. Kim, S. H. Lee", 출처: "Journal of Electrical Engineering & Technology, 15(2), 765–771, 2020.", DOI: "10.1007/s42835-020-00348-2" },
    { 연도: "2019", 제목: "Surface and Internal Discharge Propagation With the Liquid-Conductive Solid Interface Based on the Migration–Ohmic Model", 저자: "M. Kim, S. H. Kim, S. Kim, S. H. Lee", 출처: "IEEE Transactions on Magnetics, 55(9), 1–4, 2019.", DOI: "10.1109/TMAG.2019.2919072" },
  ],
  학회논문: [
    { 연도: "2026", 제목: "Image-Based Model for the Thermo-Electrical Behavior of Polymer Composites (고분자 복합재료의 열-전기적 거동에 관한 이미지 기반 모델)", 저자: "M. Kim, I. S. Kwon, S. Yu", 출처: "2026 KIEE Electrical Materials & Applications Division Autumn Conference — Excellent Paper Award.", DOI: "" },
    { 연도: "2026", 제목: "Evaluation Method of Charge-Trap Depth in Epoxy/SiO₂ Nanocomposites (에폭시/SiO₂ 나노복합재료의 전하 트랩 깊이 평가 방법)", 저자: "C. Cheon, Y. Ham, D. Koo, D. Kwon, M. Kim (CBNU), M. Kim", 출처: "2026 KIEE Electrical Materials & Applications Division Autumn Conference — Excellent Paper Award.", DOI: "" },
    { 연도: "2026", 제목: "Numerical Analysis of Space-Charge Accumulation and Local Field Distortion in Polypropylene Insulating Films with Voltage Rise Time (전압 상승시간에 따른 폴리프로필렌 절연필름의 공간전하 축적 및 국부 전계왜곡 수치해석)", 저자: "Y. Lee, E. Lee, J. Kim, S. Jung, M. Kim", 출처: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Conference — Paper Award (KIEE).", DOI: "" },
    { 연도: "2026", 제목: "Numerical Analysis of Streaming Electrification of Transformer Insulating Oil with Flow Velocity and Pipe Diameter (유속 및 배관 직경 변화에 따른 변압기 절연유의 유동대전 특성 수치해석)", 저자: "S. Jung, E. Lee, J. Kim, Y. Lee, M. Kim", 출처: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Conference — Paper Award (KIIEE).", DOI: "" },
    { 연도: "2026", 제목: "Analysis of Space-Charge Behavior in Polypropylene for HVDC via DFT- and FEM-Based Multiscale Simulation (DFT 및 유한요소법 기반 다중 스케일 해석을 통한 HVDC용 폴리프로필렌의 공간 전하 거동 분석)", 저자: "S. Yu, I. S. Kwon, M. Kim*", 출처: "The 57th KIEE Summer Conference, 2026 — Paper Award (KIEE) and Excellent Paper Award (KOEN President’s Award).", DOI: "" },
    { 연도: "2024", 제목: "Numerical Analysis of Gas Discharge Phenomena under High-Frequency Power Sources (고주파 전원에서의 기체 방전 현상에 대한 수치해석 분석)", 저자: "M. Kim, J. Son, Y. S. Cho", 출처: "The 55th KIEE Summer Conference, 2024 — Excellent Paper Award (LH President’s Award).", DOI: "" },
    { 연도: "2019", 제목: "Electric Field Analysis of HVDC Transmission Lines Using the Finite Element Method", 저자: "M. Kim, S. H. Lee", 출처: "Journal of the KIIEE, 33(4), 10–15, 2019.", DOI: "" },
    { 연도: "2018", 제목: "Permittivity Distribution Optimization for Electric Field Relaxation in Solid Insulators Inside Spacers", 저자: "M. Kim, S. H. Kim, S. H. Lee", 출처: "KIEE Conference Proceedings, 93–94, 2018.", DOI: "" },
    { 연도: "2017", 제목: "Evaluation of Circuit-Breaker Interruption Performance by Contact Geometry Variation", 저자: "M. Kim, S. Kim, S. H. Joo, J. H. Lee, C. S. Kwak, H. K. Kim, S. H. Lee", 출처: "KIEE Conference Proceedings, 70–72, 2017.", DOI: "" },
    { 연도: "2017", 제목: "Analysis of Dielectrophoretic Force on Microparticles in a Dielectric Medium Using FEM", 저자: "M. Kim, S. H. Kim, S. H. Lee", 출처: "KIEE Conference Proceedings, 51–53, 2017.", DOI: "" },
  ],
  특허: [
    { 연도: "2021", 제목: "Surface Charge Measurement Program", 저자: "Software copyright (registered)", 출처: "KR Copyright No. C-2021-003012, Jan. 2021." },
    { 연도: "2020", 제목: "Energy Harvesting System and Control Method", 저자: "Patent (application)", 출처: "KR Patent Application No. 10-2020-0156323, Nov. 2020." },
    { 연도: "2020", 제목: "Energy Harvesting System", 저자: "Patent (application)", 출처: "KR Patent Application No. 10-2020-0100287, Aug. 2020." },
    { 연도: "2018", 제목: "Optimal Design Program for Cyclotron Electromagnet", 저자: "Software copyright (registered)", 출처: "KR Copyright No. C-2018-000740, Jan. 2018." },
  ],

  // ▷ TALKS & POSTERS (최신순) — 비어 있으면 "준비 중" 안내가 표시됩니다.
  //   종류: "Oral" / "Poster" / "Invited"   사진(선택): "images/talks/파일명.jpg"
  //   포스터(선택): 포스터 원본 이미지 (클릭하면 확대) — 사진: 작은 미리보기 이미지
  //   포스터 PDF → 이미지 변환: 가로 2400px JPEG(약 1.2MB) + 미리보기 가로 640px
  //   예) { 날짜: "2027.07", 종류: "Oral", 제목: "Space-charge dynamics in PP films", 발표자: "Yejin Lee", 저자: "Y. Lee, M. Kim", 학회: "KIEE Summer Conference 2027", 수상: "", 사진: "", 포스터: "" },
  발표: [
    { 날짜: "2026.10", 종류: "Poster", 제목: "Image-Based Modeling of Thermal and Electrical Behavior in Polymer Composites",
      발표자: "Minhee Kim", 저자: "Min Hee Kim, Ik-Su Kwon (KERI), Seunggun Yu (KERI)",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju", 수상: "Excellent Paper Award",
      사진: "images/talks/2026-10-kiee-autumn-image-based-modeling-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-image-based-modeling.jpg" },
    { 날짜: "2026.10", 종류: "Poster", 제목: "AE-Based Partial Discharge Localization in a Reverberation-Dominated Stator Using Cross-Spectral Graph Fingerprints",
      발표자: "Minhee Kim", 저자: "Min Hee Kim, Yong Sung Cho (KERI)",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju",
      사진: "images/talks/2026-10-kiee-autumn-ae-pd-localization-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-ae-pd-localization.jpg" },
    { 날짜: "2026.10", 종류: "Poster", 제목: "Numerical Analysis of Ramp-Duration-Dependent Space-Charge Accumulation and Local Electric-Field Distortion in Polypropylene Films (전압 상승시간에 따른 폴리프로필렌 절연필름의 공간전하 축적 및 국부 전계왜곡 수치해석)",
      발표자: "Yejin Lee", 저자: "Yejin Lee, Junbeom Kim, Eunsu Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju",
      사진: "images/talks/2026-10-kiee-autumn-yejin-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-yejin.jpg" },
    { 날짜: "2026.10", 종류: "Poster", 제목: "Electric Double-Layer Behavior at the Oil–Pressboard Interface under DC Electric Fields (DC 전기장에 따른 절연유-프레스보드 계면의 전기 이중층 거동 분석)",
      발표자: "Eunsu Lee", 저자: "Eunsu Lee, Junbeom Kim, Yejin Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju",
      사진: "images/talks/2026-10-kiee-autumn-eunsu-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-eunsu.jpg" },
    { 날짜: "2026.10", 종류: "Poster", 제목: "Streaming Electrification of Transformer Insulating Oil Considering Flow-Channel Geometry and Flow Velocity (변압기 유로 형상 조건과 유속을 고려한 절연유 유동대전 특성 연구)",
      발표자: "Sewon Jung", 저자: "Sewon Jung, Junbeom Kim, Yejin Lee, Eunsu Lee, Minhee Kim",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju",
      사진: "images/talks/2026-10-kiee-autumn-sewon-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-sewon.jpg" },
    { 날짜: "2026.10", 종류: "Poster", 제목: "Partial Discharge and Electrical Behavior of Voids in Wire Insulation under Different Voltage Waveforms (전압 파형에 따른 도선 절연체 보이드의 부분 방전 및 전기적 거동 분석)",
      발표자: "Junbeom Kim", 저자: "Junbeom Kim, Yejin Lee, Eunsu Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE Electrical Materials & Applications Division Autumn Conference, Gyeongju",
      사진: "images/talks/2026-10-kiee-autumn-junbeom-thumb.jpg", 포스터: "images/talks/2026-10-kiee-autumn-junbeom.jpg" },
    { 날짜: "2026.08", 종류: "Poster", 제목: "Numerical Analysis of Ramp-Duration-Dependent Space-Charge Accumulation and Local Electric-Field Distortion in Polypropylene Films (전압 상승시간에 따른 폴리프로필렌 절연필름의 공간전하 축적 및 국부 전계왜곡 수치해석)",
      발표자: "Yejin Lee", 저자: "Yejin Lee, Junbeom Kim, Eunsu Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Summer Conference, Daegu University", 수상: "Paper Award (KIEE Daegu–Gyeongbuk Branch)",
      사진: "images/talks/2026-08-dg-yejin-thumb.jpg", 포스터: "images/talks/2026-08-dg-yejin.jpg" },
    { 날짜: "2026.08", 종류: "Poster", 제목: "Numerical Analysis of Streaming Electrification of Transformer Insulating Oil with Flow Velocity and Pipe Diameter (유속 및 배관 직경 변화에 따른 변압기 절연유의 유동대전 특성 수치해석)",
      발표자: "Sewon Jung", 저자: "Sewon Jung, Junbeom Kim, Yejin Lee, Eunsu Lee, Minhee Kim",
      학회: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Summer Conference, Daegu University", 수상: "Paper Award (KIIEE Daegu–Gyeongbuk Branch)",
      사진: "images/talks/2026-08-dg-sewon-thumb.jpg", 포스터: "images/talks/2026-08-dg-sewon.jpg" },
    { 날짜: "2026.08", 종류: "Poster", 제목: "Charge Accumulation and Electrical Characteristics of Oil–Pressboard Insulation by Streaming Electrification under Low DC Fields (저전계 DC 조건에서 유동대전에 의한 절연유-프레스보드의 전하 축적 및 전기적 특성 분석)",
      발표자: "Eunsu Lee", 저자: "Eunsu Lee, Junbeom Kim, Yejin Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Summer Conference, Daegu University",
      사진: "images/talks/2026-08-dg-eunsu-thumb.jpg", 포스터: "images/talks/2026-08-dg-eunsu.jpg" },
    { 날짜: "2026.08", 종류: "Poster", 제목: "Numerical Analysis of Partial Discharge Characteristics with Void Formation (수치해석 기반의 보이드 형성에 따른 부분 방전 특성 분석)",
      발표자: "Junbeom Kim", 저자: "Junbeom Kim, Yejin Lee, Eunsu Lee, Sewon Jung, Minhee Kim",
      학회: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Summer Conference, Daegu University",
      사진: "images/talks/2026-08-dg-junbeom-thumb.jpg", 포스터: "images/talks/2026-08-dg-junbeom.jpg" },
    { 날짜: "2026.07", 종류: "Poster", 제목: "Numerical Analysis of Partial Discharge Characteristics Depending on Void Shape (수치해석 기반의 보이드 형상에 따른 부분 방전 특성 분석)",
      발표자: "Junbeom Kim", 저자: "Junbeom Kim, Yejin Lee, Minhee Kim",
      학회: "The 57th KIEE Summer Conference, Pyeongchang",
      사진: "images/talks/2026-07-kiee-summer-junbeom-thumb.jpg", 포스터: "images/talks/2026-07-kiee-summer-junbeom.jpg" },
  ],

  // ▷ GALLERY (이벤트 단위, 최신순) — 사진: ["images/gallery/파일.jpg", ...] 최대 6장
  //    비어 있으면 갤러리 메뉴/섹션이 자동으로 숨겨집니다. 사진은 클릭하면 크게 보입니다.
  //    사진은 긴 변 1400px 이하, 장당 300KB 이하 권장 (휴대폰 원본은 줄여서 올리기)
  갤러리: [
    { 제목: "HEAL Lab Research Seminar", 날짜: "2026.11",
      설명: "Research meeting with Prof. Minhee Kim.",
      사진: ["images/gallery/lab-meeting-1.jpg"] },
    { 제목: "2026 KIEE Electrical Materials & Applications Division Autumn Conference", 날짜: "2026.10.22 – 10.24",
      설명: "Sono Calm Gyeongju. Poster presentations by HEAL Lab students, plus two Excellent Paper Awards for the lab.",
      사진: ["images/gallery/2026-10-kiee-autumn-1.jpg", "images/gallery/2026-10-kiee-autumn-2.jpg", "images/gallery/2026-10-kiee-autumn-3.jpg", "images/gallery/2026-10-kiee-autumn-4.jpg", "images/gallery/2026-10-kiee-autumn-5.jpg", "images/gallery/2026-10-kiee-autumn-6.jpg"] },
    { 제목: "2026 KIEE & KIIEE Daegu–Gyeongbuk Branch Summer Conference", 날짜: "2026.08.20",
      설명: "Daegu University, Gyeongsan. Poster session; Yejin Lee and Sewon Jung each received a Paper Award.",
      사진: ["images/gallery/2026-08-dg-conf-1.jpg", "images/gallery/2026-08-dg-conf-2.jpg", "images/gallery/2026-08-dg-conf-3.jpg"] },
    { 제목: "HEAL Lab Research Seminar", 날짜: "2026.08",
      설명: "Students present and discuss their latest research progress.",
      사진: ["images/gallery/lab-meeting-2.jpg"] },
    { 제목: "The 57th KIEE Summer Conference", 날짜: "2026.07.08 – 07.11",
      설명: "Yongpyong Resort, Pyeongchang. Oral presentation by Prof. Minhee Kim; the paper received the Excellent Paper Award (KOEN President’s Award).",
      사진: ["images/gallery/2026-07-kiee-summer-1.jpg", "images/gallery/2026-07-kiee-summer-2.jpg", "images/gallery/2026-07-kiee-summer-3.jpg"] },
  ],

  // ▷ JOIN ───────────────────────────────────────────
  함께하기_소개: "HEAL Lab welcomes motivated students interested in high-voltage insulation, numerical simulation, and electromagnetic applications.",
  함께하기: [
    { 항목: "Graduate Students (M.S. / Ph.D.)", 내용: "We are looking for graduate students who want to work on insulation materials, partial discharge, and multiphysics simulation. Experience with COMSOL, MATLAB, or Python is a plus but not required." },
    { 항목: "Undergraduate Researchers", 내용: "Undergraduate students in electrical engineering or related majors can join as undergraduate researchers to gain hands-on research experience." },
    { 항목: "How to Apply", 내용: "Please email Prof. Minhee Kim with your CV (and transcript) and a short note on your interests." },
  ],

  // ▷ CONTACT ────────────────────────────────────────
  연락처: { 주소: "Room 4211, Engineering Building 4, Dept. of Electrical Engineering, Keimyung University, 1095 Dalgubeol-daero, Dalseo-gu, Daegu 42601, Republic of Korea", 이메일: "minnie90@kmu.ac.kr", 전화: "", 지도검색어: "계명대학교 성서캠퍼스 공학4관" },
};
