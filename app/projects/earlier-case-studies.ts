export const EARLIER_CASE_STUDIES = {
  'switchgear-flashover-detection': {
    context: 'Siemens Energy / Gas-Insulated Switchgear',
    sections: [
      {
        title: 'The fault location mattered',
        paragraphs: [
          'During my engineering internship at Siemens Energy, I worked on detecting localized flashover in gas-insulated switchgear. A flashover is an electrical discharge across insulation. The system needed to identify which chamber was affected so the control system could isolate it and maintenance teams could focus their inspection.',
        ],
      },
      {
        title: 'My part of the detection system',
        paragraphs: [
          'I designed the high-speed current-detection module and worked within a team spanning electrical, embedded systems, and mechanical engineering. The module interfaced with the switchgear ground poles and the control unit. That gave my work two integration points: sensing the event at the equipment and delivering a signal the control unit could use.',
          'The 240 ns figure describes the detection module. Identifying and isolating the chamber depended on how the module worked with the wider switchgear controls. Designing around that distinction helped me define where my module fit and what the rest of the system needed from it.',
        ],
      },
      {
        title: 'What the design supported',
        paragraphs: [
          'The module was designed to make a fast current event actionable by linking it to a chamber-level response. In this project, the value of detecting the event quickly was that it gave the control system information it could use for fault isolation and gave maintenance teams a more specific place to inspect.',
        ],
      },
    ],
  },
  'solar-ballast-mounting': {
    context: 'Structura Energy Pvt. Ltd.',
    sections: [
      {
        title: 'Design brief',
        paragraphs: [
          'At Structura Energy, I led development of a ballast mounting structure for solar panels on flat roofs. The goal was a durable structure that could be produced at a practical cost. On a ballasted mount, the support geometry matters because it determines how the panel, the frame, and the ballast work together as an assembly.',
        ],
      },
      {
        title: 'From CAD to a physical model',
        paragraphs: [
          'I used CAD to develop the mounting geometry and 3D printing to translate it into a physical prototype. Seeing the design in physical form gave me a way to assess the arrangement of the parts, while the CAD model let me make changes to the structure and see how those changes affected the rest of the assembly.',
          'I used finite element analysis to examine the structural response of the design. The prototype and the analysis answered different questions about the same geometry. The prototype showed how the parts came together, and the analysis let me assess how the structure was expected to carry load.',
        ],
      },
      {
        title: 'What the project delivered',
        paragraphs: [
          'The work produced a mounting design for flat-roof applications, supported by CAD, 3D-printed prototyping, and structural analysis. Cost and durability were design goals throughout development. Looking at the assembled geometry alongside the simulation helped me account for both in the design.',
        ],
      },
    ],
  },
  'open-source-bioprinter': {
    context:
      'MGM University / Reverse Engineering and Additive Manufacturing Lab',
    sections: [
      {
        title: 'An existing printer as the starting point',
        paragraphs: [
          'At MGM University, I worked on a benchtop bioprinter concept built around the open-source Voron V0. I used its motion platform as a starting point and focused on the mechanical changes that would let it carry a different extrusion assembly. That made the interfaces between the original machine and the new hardware the central design problem.',
        ],
      },
      {
        title: 'Adapting the hardware',
        paragraphs: [
          'I designed a custom extrusion system and integrated the reservoir and specialized nozzle with the printer. The adaptation needed to fit the printer as a working assembly, with the motion system and the material-delivery hardware able to operate together.',
          'Working within an existing platform gave me a physical set of constraints to design around. The placement of each new component affected the available space and how it connected to the rest of the system. I treated those interfaces as part of the printer design because they determined whether the individual components would work together.',
        ],
      },
      {
        title: 'Evaluating the concept',
        paragraphs: [
          'I used prototype testing to assess the mechanical precision and reliability of the modified printer. The work gave me experience adapting open hardware to a new application and evaluating the resulting assembly at the machine level.',
        ],
      },
    ],
  },
  'finger-force-measurement': {
    context: 'Toronto Metropolitan University / Haptics and Telerobotics Lab',
    sections: [
      {
        title: 'Measuring force and motion together',
        paragraphs: [
          'As a research intern in the Haptics and Telerobotics Lab, I developed a device to measure finger force and angle for stroke rehabilitation research. Force described how much a finger pressed or resisted, while angle described its position. The research setup needed both measurements and a way to control the motor during a test.',
        ],
      },
      {
        title: 'My hardware and control work',
        paragraphs: [
          'I designed the device and built a custom controller board around an ESP32 and a TMC6300-LA motor driver. The board incorporated Hall-effect sensing and reverse-current sensing. I also wrote the field-oriented motor control logic for motor-driven force tracking.',
          'Working on the mechanical device, the board, and the control logic let me carry decisions across their interfaces. The sensors had to provide usable measurements, the driver had to actuate the mechanism, and the controller had to handle both as part of one setup.',
        ],
      },
      {
        title: 'Checking the measurements on the bench',
        paragraphs: [
          'I built the test setup, calibrated the sensors, and ran repeatability checks to see whether the instrument produced consistent readings. Bench testing verified force accuracy of 0.1 N and angle accuracy of 0.8°. Those numbers describe the measurement accuracy of the device as evaluated on the bench.',
        ],
      },
    ],
  },
  'payload-delivery-quadcopter': {
    context:
      'MGM University / Reverse Engineering and Additive Manufacturing Lab / Advanced Autonomous Aerial Vehicles Lab',
    sections: [
      {
        title: 'Designing around a payload',
        paragraphs: [
          'At MGM University, I led the design and fabrication of a quadcopter for light-to-medium payload delivery. Carrying a payload made the airframe a system-level design problem. The frame had to support the onboard hardware and payload while keeping its own weight low enough for the aircraft to fly efficiently.',
        ],
      },
      {
        title: 'Airframe and flight controls',
        paragraphs: [
          'I led development of the lightweight frame and used carbon fiber and 3D-printed components in the build. Combining those manufacturing methods let us use a lightweight structural material for the frame alongside parts shaped to fit the rest of the assembly.',
          'I integrated flight controls as part of the same build. The behavior of the assembled aircraft depended on the frame and control system working together, so I treated their integration as part of the design work. That connected choices about how we built the frame with how the quadcopter performed in flight.',
        ],
      },
      {
        title: 'Prototype flight result',
        paragraphs: [
          'The completed quadcopter achieved a 25-minute flight time. That was a result for the project aircraft and gave us a way to evaluate the integrated design beyond the weight or fit of individual parts.',
        ],
      },
    ],
  },
  'electric-powertrain-conversion': {
    context: 'Mahatma Gandhi Missions Polytechnic / Aurangabad',
    sections: [
      {
        title: 'An electric powertrain in an existing vehicle',
        paragraphs: [
          'At Mahatma Gandhi Missions Polytechnic, I led the conversion of a 2011 Tata Nano from a combustion engine to an electric powertrain. The existing vehicle set the packaging and integration constraints. The project called for fitting an electric motor, battery, and controls into a platform that had been designed for a different source of power.',
        ],
      },
      {
        title: 'Mechanical adaptation and controls',
        paragraphs: [
          'We replaced the combustion engine with a brushless DC motor and used a 5 kWh lithium-ion battery pack. I developed custom adapter plates to integrate the new drive hardware with the existing vehicle. Getting the mounting arrangement right was part of making a usable conversion because the new powertrain had to fit and connect to the original platform.',
          'I also developed the electronic throttle control. That work brought the driver interface into the conversion alongside the physical motor mounting and battery integration. The converted vehicle brought together the mechanical interfaces, electrical power, and control input.',
        ],
      },
      {
        title: 'Results from the conversion',
        paragraphs: [
          'The converted prototype achieved a 50 km range and a top speed of 60 km/h. These are the vehicle-level results of the project and put the motor, battery, and integration choices in the context of a working conversion.',
        ],
      },
    ],
  },
} as const
