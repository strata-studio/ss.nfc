/* =========================================================
   STRATA NFC GUIDE CONTENT
   - Reorder any step by moving its { ... } block up or down.
   - Wrap app button names in [brackets] to highlight them as UI pills.
   - Leave youtubeId as "" if a step only needs photos.
   - Always start local image paths with "./assets/..."
   ========================================================= */

const SITE_CONFIG = {
  brandName: "STRATASTUDIO",
  siteDomain: "stratastudio.in",
  siteUrl: "https://stratastudio.in",
  logoPath: "./assets/brand/logo.webp",
  defaultTheme: "dark", // "dark" or "light"
  badgeText: "",
  pageTitle: "NFC Customization Guide",
  pageSubtitle: "Follow these 4 quick steps to customize your piece.",

  // Subtle centered background logo watermark
  showWatermark: true,

  // Optional full walkthrough video above Step 1 (set "" to hide)
  overviewVideoId: "",
  overviewVideoLabel: "Watch Full Walkthrough",

  // Need Support? Footer (Replace 910000000000 with your real WhatsApp number)
  showSupportFooter: true,
  supportHeading: "Need Support?",
  supportLinks: [
    {
      label: "WhatsApp ↗",
      url: "https://wa.me/918767705050?text=Hello%2C%20I%20need%20help."
    },
    {
      label: "Instagram ↗",
      url: "https://instagram.com/stratastudio.in"
    }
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
      "./assets/steps/image_1.webp"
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
      "./assets/steps/image_2.webp",
      "./assets/steps/image_3.webp"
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
      "./assets/steps/image_4.webp",
      "./assets/steps/image_5.webp",
      "./assets/steps/image_6.webp"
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
      "./assets/steps/image_7.webp",
      "./assets/steps/image_8.webp"
    ]
  }
];
