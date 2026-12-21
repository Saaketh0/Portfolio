const projects = [
  {
    title: "Cobalt",
    topics: ["Fullstack", "AI"],
    description:
      "Literally just a todo app, but its really nice and clean. Also, has a cool feature where you can speak what you want and it makes the task with settings you said aloud.",
  },
  {
    title: "Chess-agent",
    topics: ["ML"],
    description:
      "I trained a transformer-based chess agent using Geometric Attention Bias, a positional encoding from the Chessformer paper. Currently trained it via supervised learning with a preprocessed dataset, with the bot reaching ~1500. For fear of it getting better than me and not having enough free time, I've put the project on hold.",
  },
  {
    title: "SongGraph",
    topics: ["Fullstack", "ML"],
    description:
      "Downloaded over 50 GB of song metadata from various sources, and classified them based on stuff like danceability, embedding them and running a k-means on the vectors to get a dense map of songs connected to their 5 most similar songs.",
  },
  {
    title: "RL Studies",
    topics: ["Robotics", "ML"],
    description: "Learning RL from scratch, implementing the most basic algos to fully understand how policy gradient RL works. Implemented VPG, TRPO, and PPO.",
  },
  {
    title: "Canyon Code & CanyonOS Web Pages",
    images: [{ src: "/Images/canyon-code-web.webp", width: 1600, height: 874, label: "Canyon Code web page" }, { src: "/Images/canyonos-web.webp", width: 1600, height: 867, label: "CanyonOS web page" }],
    topics: ["UI/UX"],
    description:
      "I revamped the UI of the Canyon Code and CanyonOS web pages, redesigning their look and user experience.",
  },
  {
    title: "Fine-tuned YOLO-26 Face Detection",
    topics: ["ML"],
    description:
      "I preprocessed the WIDER FACE dataset and used it to fine-tune YOLO-26n for face detection. I then converted the model to TensorRT format for a Jetson Nano for real-time face detection.",
  },
  {
    title: "Robotic Arm Face Tracker",
    images: [{ src: "/Images/robotic-arm-face-tracker.webp", width: 626, height: 882, label: "Robotic Arm Face Tracker" }],
    topics: ["Robotics", "ML"],
    description:
      "I built a robotic arm face-tracking project for my own interest and my Applied ML class. The project introduced me to ROS 2, Gazebo simulation, working with a Jetson board, and controlling a robotic arm.",
  },
  {
    title: "Drone (In Progress)",
    topics: ["Robotics"],
    description:
      "Building a 10 inch drone from scratch. Currently bottlenecked waiting for the battery to come.",
  },
  {
    title: "Job Scraper",
    topics: ["AI", "Fullstack"],
    description:
      "Grew tired of visiting a bunch of sites to find jobs, so made a scraper that scraped 200+ company sites plus multiple job boards and sent new postings to me every hour. Was able to switch the search parameters and add more job boards to target research scientist roles for my GF.",

  },
  {
    title: "Full Body Motion Tracking Device",
    topics: ["ML", "Robotics", "Fullstack"],
    description:
      "For my senior capstone, my team and I built a full-body sprint tracking system that combined sensors for form and biometric feedback. I focused on the software side, including 3D movement analysis, heartbeat analysis, sensor fusion, and backend processing.",
  },
  {
    title: "Autosearch Complete RNN",
    topics: ["ML"],
    description:
      "For my AI class, I built a character-level RNN autocomplete system in PyTorch. I also built a custom sliding-window pipeline that reduced preprocessing time and trained the model on War and Peace.",
  },
  {
    title: "Full Stack Nutrition Tracking App",
    topics: ["AI", "Fullstack"],
    description:
      "I built a nutrition tracking app with barcode scanning, automatic food analysis, and micronutrient tracking so it combines the features I liked most across existing tools.",
  },
  {
    title: "miniGPT",
    topics: ["ML"],
    description:
      "I implemented a mini GPT-style decoder-only model and trained it on Shakespeare data, then moved from a simple tokenizer toward GPT-2 tokenizer compatibility.",
  },
  {
    title: "Spotify Current Song Player",
    topics: ["Fullstack"],
    description:
      "I created a Chrome extension that shows the currently playing Spotify song on the top left of the tab. Did this back in 2023 without any AI help, probably the most painful debugging sessions I've had.",
    image: "/Images/Chrome_Extension_Smaller.jpg",
  },
  {
    title: "Ultrasonic Distance Tracker",
    topics: ["Robotics"],
    description:
      "For my embedded systems class, I built a device using an Arduino Uno, HC-SR04 ultrasonic sensor, and 4-digit 7-segment display to measure and show distance in centimeters.",
    image: "/Images/IMG_5548.jpg",
  },
  {
    title: "Cooking Recipe Generator",
    topics: ["Fullstack"],
    description:
      "For a hackathon, my team built a recipe search app that accepted ingredient constraints and scraped candidate recipes using a React front end and Python/Flask backend.",
  },
  {
    title: "This Portfolio Website",
    images: [{ src: "/Images/old-portfolio.webp", width: 1440, height: 810, label: "Old Portfolio Website" }],
    topics: ["Fullstack", "UI/UX"],
    description:
      "I built this portfolio with React and Git and did a major redesign in January 2025, and another January 2026. Touched up website again Feb 2026. Current design created Dec 2026.",
  },
  {
    title: "Snake Game",
    topics: ["Fullstack"],
    description:
      "In ECE 122, I implemented Snake in Python with Tkinter, including game mechanics and visuals.",
    image: "/Images/Snake_game.png",
  },
  {
    title: "Tetris",
    topics: ["Fullstack"],
    description:
      "In ECE 122, I built a fully functional Tetris clone in Python with Tkinter, focusing on game logic and UI behavior.",
    image: "/Images/Tetris_game.png",
  },
];

export default projects;
