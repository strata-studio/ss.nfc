/* =========================================================
   STRATA NFC GUIDE CONTENT
   - Reorder any step by moving its { ... } block up or down.
   - Leave youtubeId as "" if a step only needs photos.
   - Always start local image paths with "./assets/..."
   ========================================================= */

const SITE_CONFIG = {
  brandName: "stratastudio.in",
  logoPath: "./assets/brand/logo.jpg",
  defaultTheme: "dark", // "light" or "dark"
  badgeText: "",
  pageTitle: "NFC Customization Guide",
  pageSubtitle: "Follow these quick steps to customize your piece",

  // Optional subtle background watermark using your logo
  showWatermark: true,

  // Optional full walkthrough video shown above Step 1 (set "" to hide)
  overviewVideoId: "",
  overviewVideoLabel: "Watch Full Walkthrough",

  // Help / Support Footer (set showSupportFooter to true to bring it back)
  showSupportFooter: false,
  supportHeading: "Need help customizing your piece?",
  supportLinks: [
    { label: "WhatsApp Support", url: "https://wa.me/910000000000" },
    { label: "Instagram", url: "https://instagram.com/yourhandle" }
  ]
};

const STEPS = [
  {
    title: "NFC Application",
    description: "Download the NFC Tools app from Google Play to get started.",
    links: [
      {
        label: "Install NFC Tools on Google Play ↗",
        url: "https://play.google.com/store/apps/details?id=com.wakdev.wdnfc"
      }
    ],
    listHeading: "After installing:",
    ordered: true, // true = numbered (1, 2, 3), false = bullet points
    bullets: [
      "Turn on NFC on your phone.",
      "Open the NFC Tools app.",
      "Approach your tag to be read in the app."
    ],
    tip: "You can check on Google whether your phone supports NFC. If you need any assistance, feel free to reach out to us :)",
    youtubeId: "",
    images: [
      "./assets/steps/image_1.jpeg"
    ]
  },
  {
    title: "NFC Tag Setup",
    description: "Select the Write option at the top, then select Add a record.",
    bullets: [],
    tip: "",
    youtubeId: "",
    images: [
      "./assets/steps/image_2.jpeg"
    ]
  },
  {
    title: "Category",
    description: "Choose any category you prefer to customize your tag.",
    bullets: [
      "I'll choose the Social Media category option to demonstrate the process."
    ],
    tip: "",
    youtubeId: "",
    images: [
      "./assets/steps/image_3.jpeg"
    ]
  },
  {
    title: "Instagram Setup",
    description: "I've selected the Instagram option under the Social Media category to demonstrate the process.",
    bullets: [
      "You can choose any option based on your preference.",
      "Proceed accordingly to customize your tag.",
      "Enter your username without the \"@\" symbol.",
      "You will see the Instagram entry added under the Write options.",
      "Make sure the task data is within the 132-byte limit."
    ],
    tip: "",
    youtubeId: "",
    images: [
      "./assets/steps/image_4.jpeg",
      "./assets/steps/image_5.jpeg",
      "./assets/steps/image_6.jpeg"
    ]
  },
  {
    title: "NFC Write",
    description: "Write your selected information to the NFC tag.",
    ordered: true,
    bullets: [
      "Select Write.",
      "Hold your phone near the NFC tag.",
      "Tap Approach when prompted.",
      "A confirmation will appear once the tag is successfully written."
    ],
    tip: "",
    youtubeId: "",
    images: [
      "./assets/steps/image_7.jpeg",
      "./assets/steps/image_8.jpeg"
    ]
  }
];
