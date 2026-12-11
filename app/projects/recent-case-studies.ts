export const RECENT_CASE_STUDIES = {
  biomems: {
    context: 'NYU Tandon School of Engineering / BioMEMS',
    sections: [
      {
        title: 'From fluid uptake to sensor response',
        paragraphs: [
          'I explored how a swellable hydrogel patch might track changes in levodopa concentration in interstitial fluid. A change at the skin has to travel through the microneedle and backing before it reaches the electrode. The gel’s wetting time, the distance the drug travels, and the electrode’s uptake can each contribute to the delay in the current signal.',
          'I built the transport study around two scenarios. A changing input let me examine whether a current peak followed an exposure peak and how long the current lingered afterward. A fixed input let me examine how long the 37-needle array took to approach its steady current from dry and prehydrated starting conditions.',
        ],
      },
      {
        title: 'Comparing design choices in the model',
        paragraphs: [
          'The Python finite-volume study included 54 design cases across two needle lengths, three backing thicknesses, three assumed diffusivities, and three wetting delays. I ran 20 supplemental cases to check the sensitivity of the result to factors such as electrode uptake and the timing of the input. I screened elastic needle buckling separately from the transport analysis.',
          'I compared needle and backing geometries at the same assumed diffusivity and wetting delay. A longer transport path increased both the delay to peak current and the time the current took to recover. Holding the other assumptions fixed let me isolate the effect of the geometry on both response measures.',
        ],
      },
      {
        title: 'What I would validate on the bench',
        paragraphs: [
          'I used ParaView to examine the predicted transport fields in the mold-derived 37-needle array. Its startup result uses a different metric from the pulse study. The model reached 90% of steady current in about 16 minutes when initialized as prehydrated and about 124 minutes from dry under the same fixed input.',
          'The results identify candidate geometries and test conditions for a physical study. Comparing actual formulations would require measured diffusivity and wetting times, along with electrode calibration. The buckling screen would also need measured insertion-state stiffness and needle loading before it could support a recommendation about insertion performance.',
        ],
      },
    ],
  },
  'loi-apparatus': {
    context: 'NYU Fire Lab / Ignyte Lab',
    sections: [
      {
        title: 'Designing for repeatable measurements',
        paragraphs: [
          'Our research needed a limiting oxygen index apparatus for combustion and flame-spread experiments. The mechanical design had to support a repeatable test setup, including how gas was mixed and where measurements were taken. I used ASTM D2863 and ISO 4589 as design references while turning those needs into a buildable assembly.',
          'My contribution covered the SolidWorks assembly, fabrication, and measurement integration. I worked in a four-person team alongside electrical engineers and software developers. The team built and wired the apparatus together, which made it important for the mechanical drawings and assembly notes to communicate how the hardware fit around the sensors and wiring.',
        ],
      },
      {
        title: 'Making the apparatus buildable',
        paragraphs: [
          'I applied design-for-manufacturing principles to the part and assembly decisions and turned the CAD into two-dimensional machining drawings with GD&T to ASME Y14.5-2018. I documented the build and setup so the team could assemble the apparatus consistently and refer to the same configuration when comparing test results.',
          'I selected and integrated the sensors and measurement instrumentation as part of the mechanical work. I treated access for measurement and assembly as design requirements because the same hardware had to support both running the experiment and checking the flow assumptions behind it.',
        ],
      },
      {
        title: 'Checking airflow predictions on the apparatus',
        paragraphs: [
          'I used ANSYS Fluent and OpenLB to study the airflow and compared their predictions with hot-wire anemometry measurements. The comparison gave the team a way to check the simulation against the apparatus as built. After minor changes to the mixing-chamber geometry, the comparison showed agreement between the airflow predictions and measurements.',
          'The comparison applies to the airflow in the tested configuration. The drawings and setup notes document the hardware that produced those measurements, giving the team a reference for evaluating later geometry or instrumentation changes.',
        ],
      },
    ],
  },
  'eyemote-slit-lamp': {
    context: 'Eyemote Vision Inc. / Hardware Engineering Lead',
    sections: [
      {
        title: 'Bringing a clinical instrument into a remote workflow',
        paragraphs: [
          'At Eyemote Vision, I worked on a teleoperable robotic slit lamp for ophthalmic examinations. The challenge was to bring the mechanisms, sensors, electronics, and imaging software together in an instrument that could be operated remotely. I worked with healthcare professionals on the requirements and used their feedback as an input to prototype development.',
          'As Hardware Engineering Lead, I owned the SolidWorks mechanical assemblies and led the 12-person team that built the first working prototype. I coordinated the mechanical, embedded systems, and software work so the groups had a common assembly to design around and a physical build on which to test integration.',
        ],
      },
      {
        title: 'Designing around the system interfaces',
        paragraphs: [
          'Sensor alignment affected several parts of the device at once. The mechanical structure had to hold the sensors in the intended positions, the embedded electronics had to support them, and the imaging software had to receive usable output. I included those relationships in the hardware architecture alongside power delivery, signal integrity, and reliability.',
          'I used the assemblies to communicate the physical interfaces to the rest of the team. During prototype testing, I used observations from bench tests and clinical feedback to address alignment and troubleshoot reliability across more than 50 iterations. This gave us a way to relate a reported problem to a particular hardware build and work across disciplines on the next change.',
        ],
      },
      {
        title: 'Making the next build repeatable',
        paragraphs: [
          'I maintained bills of materials, assembly notes, and test checklists alongside the CAD. These records helped the team reproduce builds, carry test findings into the next iteration, and hand the work between mechanical, electronics, and software teammates.',
          'The milestone described here is an integrated, working prototype. The project gave me experience translating clinical requirements into mechanical design, then using test evidence to refine a device whose behavior depended on several disciplines working together.',
        ],
      },
    ],
  },
  'lattice-testing': {
    context: 'NYU / Additive Manufacturing of Metallic Materials',
    sections: [
      {
        title: 'Comparing two loading modes',
        paragraphs: [
          'In a three-person NYU team, I investigated how a 316L stainless steel lattice made by laser powder bed fusion behaved under compression and tension. The specimens shared the same internal lattice architecture. The tensile version had additional shoulders for the grips, which allowed us to probe a different loading mode with a comparable lattice core.',
          'We tested five compression specimens and five tensile specimens. Testing several specimens per group let us look for behavior the samples shared and see how much the response varied within each group. I helped carry out testing on the Instron universal testing machine and compared the resulting stress–strain curves.',
        ],
      },
      {
        title: 'Putting load and displacement in context',
        paragraphs: [
          'Before testing the compression pieces, the team measured their external dimensions with calipers. Using the measured cross-sectional envelope let us express the applied load as nominal stress for each specimen. We also used the measured specimen height to calculate strain from the machine displacement.',
          'The stress and strain calculations gave us a way to compare curves from parts with slightly different dimensions. Reporting the loading mode and measurement point alongside the result also made the comparison easier to interpret, especially because the compression and tensile runs used different stopping criteria.',
        ],
      },
      {
        title: 'What the measurements showed',
        paragraphs: [
          'At 10 mm of compression, the five specimens reached nominal stresses from 15.48 to 18.61 MPa. Their curves followed similar trends. Under tension, the group observed a wider range of displacement at the test endpoint. The values characterize these specimens and their lattice architecture under the conditions of the study.',
          'The comparison gave us a first view of how the same lattice core responds to different loading. A follow-up study with more specimens and close inspection of the failed struts could help establish how much of the variation comes from the lattice geometry and how much comes from the condition of the printed material.',
        ],
      },
    ],
  },
} as const
