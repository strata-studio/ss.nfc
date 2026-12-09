/* =========================================================
   STRATA NFC GUIDE CONTENT
   - Reorder any step by moving its { ... } block up or down.
   - Leave youtubeId as "" if a step only needs a photo.
   - Always start local image paths with "./assets/..."
   ========================================================= */

const SITE_CONFIG = {
  brandName: "STRATA",
  logoPath: "./assets/brand/logo.png",
  defaultTheme: "light", // "light" or "dark"
  badgeText: "NFC Customization Guide",
  pageTitle: "Customize Your Strata Product",
  pageSubtitle: "Follow these 10 quick steps to assemble and personalize your piece.",

  // Optional full walkthrough video shown above Step 1 (set "" to hide)
  overviewVideoId: "",
  overviewVideoLabel: "Watch Full Walkthrough",

  // Help / Support Footer
  supportHeading: "Need help customizing your piece?",
  supportLinks: [
    { label: "WhatsApp Support", url: "https://wa.me/910000000000" },
    { label: "Instagram", url: "https://instagram.com/yourhandle" }
  ]
};

const STEPS = [
  {
    title: "Unbox & Check All Parts",
    description: "Lay out every 3D-printed piece and accessory on a clean, flat surface before starting.",
    bullets: [
      "Verify all printed parts and connectors are included",
      "Keep small pieces away from edges"
    ],
    tip: "Good lighting makes spotting alignment notches much easier.",
    image: "./assets/steps/step-01.webp",
    youtubeId: "dQw4w9WgXcQ" // Replace with your 11-character YouTube video ID
  },
  {
    title: "Clean & Prep the Surfaces",
    description: "Wipe down the main body gently with a dry microfiber cloth to remove any packing dust.",
    bullets: [
      "Avoid harsh chemical cleaners or hot water",
      "Keep away from direct heat above 55°C"
    ],
    tip: "",
    image: "./assets/steps/step-02.webp",
    youtubeId: ""
  },
  {
    title: "Test-Fit Before Locking",
    description: "Do a dry fit of your modular attachments so you know the exact orientation you want.",
    bullets: [
      "Match the guide arrows on the back of each piece",
      "Check symmetry from the front angle"
    ],
    tip: "Never force a tight joint—rotate 180° and recheck alignment first.",
    image: "./assets/steps/step-03.webp",
    youtubeId: ""
  },
  {
    title: "Attach the Base Frame",
    description: "Slide the base connector into the lower channel until you feel a soft click.",
    bullets: [],
    tip: "",
    image: "./assets/steps/step-04.webp",
    youtubeId: ""
  },
  {
    title: "Insert Your Custom Accent Piece",
    description: "Place your chosen color insert or nameplate into the front recess.",
    bullets: [
      "Press evenly on both corners",
      "Confirm it sits flush with the outer edge"
    ],
    tip: "",
    image: "./assets/steps/step-05.webp",
    youtubeId: "dQw4w9WgXcQ" // Example second step video
  },
  {
    title: "Align the Secondary Layer",
    description: "Position the second layer onto the alignment pins and press straight down.",
    bullets: [],
    tip: "",
    image: "./assets/steps/step-06.webp",
    youtubeId: ""
  },
  {
    title: "Secure the Fasteners",
    description: "Snap or twist the locking clips into place to hold all layers firmly together.",
    bullets: [
      "Tighten only until snug—do not over-torque",
      "Give the assembly a gentle shake test"
    ],
    tip: "",
    image: "./assets/steps/step-07.webp",
    youtubeId: ""
  },
  {
    title: "Add Personal Finishing Touches",
    description: "Swap optional toppers, charms, or grip pads depending on how you plan to display it.",
    bullets: [],
    tip: "",
    image: "./assets/steps/step-08.webp",
    youtubeId: ""
  },
  {
    title: "Check Balance & Function",
    description: "Set the finished piece on its final surface and test any moving or modular parts.",
    bullets: [],
    tip: "",
    image: "./assets/steps/step-09.webp",
    youtubeId: ""
  },
  {
    title: "Care & Display",
    description: "Your customized Strata piece is ready! Keep it indoors away from car dashboards or direct hot sunlight.",
    bullets: [
      "Dust occasionally with a soft brush or cloth",
      "Tap this NFC tag anytime to revisit the guide"
    ],
    tip: "Tag us on Instagram—we love featuring custom customer builds.",
    image: "./assets/steps/step-10.webp",
    youtubeId: ""
  }
];
