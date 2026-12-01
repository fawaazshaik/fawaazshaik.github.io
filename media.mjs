export const media = {
  "e-cap": {
    images: [
      ["exploded", "Exploded CAD model showing the cap stack and pill bottle"],
      ["assembly", "Assembly drawing with exploded and assembled cap views and parts callouts"],
      ["schematic", "E-Cap circuit schematic centred on the ESP32-S3 module"],
      ["pcb-layout", "KiCad routing view of the circular two-layer PCB"],
      ["pcb-front", "Front PCB render with the ESP32-S3 module and component placement"],
      ["pcb-back", "Back render of the circular PCB"],
      ["app", "Mobile web interface screens for medication tracking, reminders, and alerts"],
      ["fmea", "Failure modes, estimated risk ratings, and proposed mitigations"],
      ["bom", "Bill of materials and estimated component costs in Canadian dollars"]
    ]
  },
  "object-detection-arm": {
    images: [
      ["masterpi", "MasterPi hardware platform with an orange robotic arm, camera and gripper"],
      ["workflow", "Workflow diagram from YOLOX detections through inverse kinematics to servo motion"]
    ]
  },
  "line-tracking-robot": {
    images: [
      ["track", "MasterPi on the marked test course beside a track obstacle"],
      ["demo-poster", "Frame from the robot’s test run on a blue line"],
      ["workflow", "Workflow diagram showing camera input, PID steering and ultrasonic feedback"]
    ],
    video: {
      title: "Line-tracking demonstration",
      poster: "demo-poster",
      description: "A short, silent lab clip shows the MasterPi rover driving on the marked test track."
    }
  },
  "shape-detection-arm": {
    images: [
      ["workflow", "Workflow diagram from contour recognition through coordinate transforms and pick-and-place"],
      ["masterpi", "The MasterPi camera, gripper and arm used as the hardware platform"]
    ]
  },
  "snake-game": {
    images: [
      ["gameplay", "Snake running in the SDL2 game window with score and lives displayed"],
      ["pause-menu", "Snake pause menu in the SDL2 game window"],
      ["multiplayer", "Two player-controlled snakes in the multiplayer game"]
    ],
    video: {
      title: "Gameplay demonstration",
      poster: "gameplay",
      description: "A silent excerpt shows single-player play, the pause menu, and two-player mode. The footage is cropped to the game window."
    }
  },
  "modular-humanoid": {
    images: [
      ["assembly", "Five SolidWorks views of the assembled modular humanoid robot"],
      ["ball-joint", "Dimensioned and alternate views of the ball joint component"],
      ["socket-joint", "Dimensioned and alternate views of the mating socket"],
      ["revolute-joint", "Revolute joint geometry and dimensioned view"],
      ["clevis-joint", "Clevis joint geometry and mating feature"],
      ["block-one", "First modular building block with two studs and dimensioned view"],
      ["block-two", "Second modular building block with six studs and dimensioned view"],
      ["initialled-block", "Custom modular component with engraved initials"],
      ["face-block", "Custom block with the humanoid’s face"],
      ["custom-block", "Custom stepped block shown in three orientations"]
    ]
  }
};

