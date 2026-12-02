export const identity = {
  name: "Ahmed Fawaaz Shaik",
  personalEmail: "ahmedfawaazshaik@gmail.com",
  sfuEmail: "afs9@sfu.ca",
  linkedin: "https://www.linkedin.com/in/fawaaz-shaik-b1543b226/",
  github: "https://github.com/fawaazshaik"
};

export const skills = [
  ["Mechanical design", "SolidWorks, AutoCAD, Tinkercad, CAD modelling, mechanical design, assembly design, engineering drawings"],
  ["Electronics", "KiCad, PCB layout, circuit design, ESP32-S3, Arduino, Raspberry Pi, sensor integration"],
  ["Software", "C, C++, Python, Java, JavaScript, HTML, CSS, Git, GitHub, Linux"],
  ["Robotics & controls", "MasterPi, VEX, LEGO SPIKE Prime, PID control, motor control, OpenCV, YOLOX"]
];

export const experience = [
  ["Zebra Robotics", "STEM Instructor – Robotics & Coding", "June 2026 – Present", "Teach Python, C++, and JavaScript through hands-on projects for students aged 5–18. Coach robotics competition teams, guide VEX and LEGO SPIKE Prime builds, and troubleshoot motor, sensor, wiring, and code issues with students."],
  ["Young Innovators", "STEAM Instructor", "October 2025 – April 2026", "Taught Python, robotics, and introductory machine learning through coding and chatbot projects. Guided VEX and micro:bit sensor programming and introduced Tinkercad modelling and 3D printing."],
  ["TAG Engineering Inc.", "Assistant Engineer – High School Engineering Co-op", "May 2025 – June 2025", "Created and revised AutoCAD drawings and building layouts, updated HVAC, plumbing, and electrical documentation, and built a website showcasing the firm’s services and projects."]
];

export const projects = [
  {
    slug: "e-cap", title: "E-Cap", subtitle: "IoT smart medication cap", category: "Embedded systems", date: "January – April 2026",
    summary: "A smart-cap design study that fits sensing, reminders, and a circular ESP32-S3 board into the footprint of a pill bottle cap.",
    tech: ["Mechanical CAD", "KiCad", "ESP32-S3", "HTML"],
    objective: "Design a connected cap for a standard 16-dram pill bottle. The concept uses cap-opening events as a logging input and pairs the cap with a mobile reminder and scheduling interface.",
    challenges: "The circular enclosure had to accommodate a display, battery, charging contacts, and PCB. The board layout also had to account for antenna clearance, sensing stability, and current demands from the audio and haptic drivers.",
    contribution: "I designed mechanical components and CAD assemblies, developed circuit schematics, contributed to placement and routing of the circular two-layer PCB in KiCad, and helped build the HTML companion interface.",
    process: "The team developed the mechanical stack-up and the electrical subsystems together. The board design included an antenna copper keepout and a bottom ground plane. A failure mode and effects analysis (FMEA) documented proposed mitigations for reverse polarity, software hangs, and false sensing events. The web interface explored scheduling, reminders, and dose logging.",
    results: "The MSE 102 design package included assembly drawings, schematics, a board layout, the app interface, an FMEA, and a bill of materials. The estimated design cost was CAD $120.44. The work was an academic engineering design project.",
    lessons: "Developing the enclosure and electronics together made packaging constraints visible early. The project also reinforced the value of prototyping a simple interface around the actions a user performs most often."
  },
  {
    slug: "object-detection-arm", title: "AI-Powered Object Detection & Robotic Arm", category: "Robotics", date: "May – August 2026",
    summary: "Camera detections feed an inverse-kinematics workflow on a MasterPi robotic arm.",
    tech: ["Python", "YOLOX", "MasterPi", "Inverse kinematics"],
    objective: "Connect camera-based object recognition to a robotic arm so recognized targets can inform manipulation.",
    challenges: "The detection process, coordinate transfer, and motor commands had to stay synchronized. Arm positioning also depended on reliable wiring and predictable hardware response.",
    contribution: "I integrated YOLOX camera detections with MasterPi, developed Python control functions linking detections to arm positions and motor commands, and diagnosed wiring and motion issues during integration.",
    process: "The program reads detections from an external vision process and hands them to motion logic. The arm uses inverse kinematics for target poses and commands the servos through a staged movement sequence.",
    results: "During an integration test, the arm ran its search sequence but received no detections. The team traced the issue to missing execute permission on the rebuilt YOLOX binary. After restoring permission, the detector sent labels and the left and right search states updated.",
    lessons: "A working motion loop can hide a failed vision process. Checking the detector’s startup status and logging an explicit failure would make this easier to diagnose."
  },
  {
    slug: "line-tracking-robot", title: "Autonomous Line-Tracking & Obstacle-Avoidance Robot", category: "Robotics", date: "May – August 2026",
    summary: "A MasterPi rover combines camera feedback, PID steering, and ultrasonic ranging.",
    tech: ["Python", "PID control", "OpenCV", "Ultrasonic sensing"],
    objective: "Follow a marked path autonomously and respond when an obstacle interrupts the route.",
    challenges: "The robot needed stable steering corrections while monitoring distance. During testing, the arm itself obstructed the ultrasonic sensor and triggered false detections.",
    contribution: "I programmed PID-based motor speed adjustments, integrated ultrasonic feedback with navigation logic, and tested and debugged sensor readings and motor responses.",
    process: "OpenCV estimates the line centre, and PID output adjusts motor speeds based on the resulting position error. The navigation routine averages ultrasonic readings and uses a 20 cm obstacle threshold to switch from line tracking to the avoidance routine.",
    results: "The project implemented autonomous line tracking and obstacle-triggered stop and reverse behaviours. Navigation routines were refined through sensor and motor testing.",
    lessons: "Line tracking and obstacle response need to be tested together because a manoeuvre can move the line out of the camera’s field of view."
  },
  {
    slug: "shape-detection-arm", title: "Computer Vision-Based Shape Detection & Robotic Arm", category: "Robotics", date: "May – August 2026",
    summary: "OpenCV geometry feeds a camera-guided pick-and-place sequence.",
    tech: ["Python", "OpenCV", "MasterPi", "Servo control"],
    objective: "Recognize a selected geometric shape in a camera frame and use its position to guide a robotic pick-and-place operation.",
    challenges: "Contours depend on the camera view and segmentation. A stable detection still needs to be translated into a reachable arm position with enough clearance for the gripper.",
    contribution: "I developed the Python and OpenCV shape recognition routines, programmed pick-and-place motion sequences, and troubleshot recognition and movement timing through iterative tests.",
    process: "The vision routine filters candidate contours and classifies their geometry. Camera calibration and coordinate transforms connect the selected target to the arm’s inverse-kinematics and servo commands.",
    results: "The project report records a successful triangle pickup. A subsequent frame was misclassified as a circle while the arm was resetting. The team added an arm-busy flag to suspend detection during motion.",
    lessons: "Motion blur and gripper occlusion can make a frame unsuitable for classification. Tying detection to arm state addresses that failure mode directly, and requiring agreement across several settled frames could further improve robustness."
  },
  {
    slug: "snake-game", title: "Snake Game", category: "Software", date: "April 2026 · MSE 152",
    summary: "A native SDL2 game with linked-list movement, an input queue, and multiplayer.",
    tech: ["C", "SDL2", "Linux", "Makefile", "Git"],
    objective: "Extend an SDL2 course starter into a playable Snake game and exercise dynamic allocation, collision logic, and input handling.",
    challenges: "Movement updates need a consistent list state as segments are allocated and freed. Rapid key presses must be buffered and consumed in order across game ticks.",
    contribution: "The submitted input module credits me with refactoring keyboard handling to use the queue’s enqueue function. This routed direction changes through the shared queue API instead of writing to its storage directly.",
    process: "The team used linked-list nodes for the snake body, collision checks for walls and self-contact, and a bounded FIFO input queue. The project was structured with a Makefile and maintained with Git and GitHub. The supplied tests cover linked-list operations and queue order, capacity, and wraparound.",
    results: "The team submission includes scoring, lives, speed changes, restart, a pause menu, persistent high scores, and multiplayer. The gameplay recording shows the submitted game in action.",
    lessons: "A dedicated queue interface keeps input handling independent of how the queue stores events. Testing the boundary cases is especially useful for fixed-capacity buffers and dynamically allocated lists."
  },
  {
    slug: "modular-humanoid", title: "Modular Humanoid Robot Design & Assembly", category: "Mechanical design", date: "SolidWorks design project",
    summary: "Nine custom components assembled into a humanoid using several joint types.",
    tech: ["SolidWorks", "Part modelling", "Assembly mates", "Dimensional tolerancing"],
    objective: "Model a reusable set of mechanical blocks and assemble them into a complete humanoid form.",
    challenges: "Joint dimensions and mating geometry had to work across reusable parts while still permitting the intended relative movement in the assembly.",
    contribution: "I modelled nine custom mechanical components, including the ball and socket parts, revolute and clevis joints, and custom blocks, and assembled the humanoid in SolidWorks.",
    process: "The work started with individual part models and dimensioned views. The parts were combined using assembly mates, with attention to joint fit, orientation, and clearance across the body and limbs.",
    results: "The supplied SolidWorks deliverables include nine part models, a complete humanoid assembly, and component and assembly screenshots.",
    lessons: "Sizing the interfaces consistently across parts makes it easier to reuse components and diagnose poor fit at the assembly level."
  }
];

