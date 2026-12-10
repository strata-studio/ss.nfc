/* =========================================================
   STRATA NFC GUIDE CONTENT
   - Reorder any step by moving its { ... } block up or down.
   - Wrap app button names in [brackets] to highlight them as UI pills.
   - Leave youtubeId as "" if a step only needs photos.
   - Always start local image paths with "./assets/..."
   ========================================================= */

const SITE_CONFIG = {
  brandName: "STRATA",
  logoPath: "./assets/brand/logo.jpg", // Transparent .png or .webp blends cleanest
  defaultTheme: "dark",                // "dark" or "light"
  badgeText: "",
  pageTitle: "NFC Customization Guide",
  pageSubtitle: "Follow these 4 quick steps to customize your piece.",

  // Subtle centered background logo watermark
  showWatermark: true,

  // Optional full walkthrough video above Step 1 (set "" to hide)
  overviewVideoId: "",
  overviewVideoLabel: "Watch Full Walkthrough",

  // Need Help Bar — kept hidden for now (set true anytime to show it)
  showSupportFooter: false,
  supportHeading: "Need help?",
  supportLinks: [
    { label: "WhatsApp", url: "https://wa.me/910000000000" },
    { label: "Instagram", url: "https://instagram.com/yourhandle" }
  ]
};

const STEPS = [
  {
    title: "Install NFC Tools & Scan Tag",
    description: "Download the free NFC Tools app on your phone to read and customize your Strata tag.",
    links: [
      {
        label: "Google Play ↗",
        url: "https://play.google.com/store/apps/details?id=com.wakdev.wdnfc",
        platform: "android"
      },
      {
        label: "App Store ↗",
        url: "https://apps.apple.com/app/nfc-tools/id1252962749",
        platform: "ios"
      }
    ],
    listHeading: "After installing:",
    ordered: true,
    bullets: [
      "Turn on [NFC] in your phone settings (on newer iPhones, NFC stays on automatically).",
      "Open [NFC Tools] and hold your phone near the tag to test reading it."
    ],
    tip: "On most Android phones, the NFC sensor is near the upper back camera. On iPhone, tap the top edge of the phone.",
    warning: "",
    youtubeId: "",
    images: [
      { src: "./assets/steps/image_1.jpeg", caption: "Read your tag inside NFC Tools" }
    ]
  },
  {
    title: "Add a Record & Pick a Category",
    description: "Open the [Write] tab at the top, tap [Add a record], and pick what you want your tag to open.",
    ordered: true,
    bullets: [
      "Tap [Write] → [Add a record].",
      "Choose any category (Website URL, Contact, Wi-Fi, or [Social Media]).",
      "The example below uses [Social Media] to walk through the setup."
    ],
    tip: "",
    warning: "",
    youtubeId: "",
    images: [
      { src: "./assets/steps/image_2.jpeg", caption: "1. Tap Write → Add a record" },
      { src: "./assets/steps/image_3.jpeg", caption: "2. Choose any category" }
    ]
  },
  {
    title: "Set Up Your Link",
    description: "Select your platform and enter your details. Example below links an [Instagram] profile.",
    ordered: true,
    bullets: [
      "Select [Instagram] (or whichever platform you prefer).",
      "Enter your username without the [@] symbol, then tap [OK].",
      "Confirm the new entry appears under the [Write] tab."
    ],
    tip: "",
    warning: "Keep total record size within the 132-byte limit. Standard usernames and short URLs fit easily.",
    youtubeId: "",
    images: [
      { src: "./assets/steps/image_4.jpeg", caption: "1. Select your platform" },
      { src: "./assets/steps/image_5.jpeg", caption: "2. Enter username without @" },
      { src: "./assets/steps/image_6.jpeg", caption: "3. Check record & byte size" }
    ]
  },
  {
    title: "Write to Tag & Test",
    description: "Save your customized link onto your Strata NFC tag.",
    ordered: true,
    bullets: [
      "Tap [Write / ... Bytes].",
      "Hold your phone steady against the NFC tag when [Approach an NFC tag] appears.",
      "Wait for the confirmation checkmark, then close the app and tap your piece to test it."
    ],
    tip: "",
    warning: "Do not tap \"Lock tag\" in NFC Tools — locking is permanent and prevents rewriting your piece later.",
    youtubeId: "",
    images: [
      { src: "./assets/steps/image_7.jpeg", caption: "1. Tap Write & hold near tag" },
      { src: "./assets/steps/image_8.jpeg", caption: "2. Write complete confirmation" }
    ]
  }
];
