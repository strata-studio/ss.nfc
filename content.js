/* =========================================================
   STRATA NFC GUIDE CONTENT
   - Reorder any step by moving its { ... } block up or down.
   - Wrap app button names in **bold** (e.g., **Write**).
   - Match each point's imgIndex (0, 1, 2) to its screenshot for live sync.
   - Leave youtubeId as "" if a step only needs screenshots.
   - Always start local paths with "./assets/..."
   ========================================================= */

const SITE_CONFIG = {
  brandName: "STRATASTUDIO",
  siteDomain: "stratastudio.in",
  siteUrl: "https://stratastudio.in",
  logoPath: "./assets/brand/logo.webp",
   
  headFontFile: "",

  defaultTheme: "dark", // "dark" or "light"
  pageTitle: "NFC Customization Guide",
  pageSubtitle: "4 quick steps to link your Strata piece.",

  // Subtle centered background logo watermark
  showWatermark: true,

  // Optional full walkthrough video above Step 1 (set "" to hide)
  overviewVideoId: "",
  overviewVideoLabel: "Watch Full Walkthrough",

  // Completion card shown after Step 4 in Focus Mode
  doneTitle: "You're all set",
  doneMessage: "Close NFC Tools and tap your Strata piece against your phone to test your custom link.",

  showTopDomain: false,      // "stratastudio.in" subtitle under the top bar brand name
  showSupportFooter: false,  // Bottom "Need Support?" WhatsApp & Instagram bar
  showBottomSiteLink: false, // Bottom "stratastudio.in ↗" link & completion card website button

  supportHeading: "Need Support?",
  supportLinks: [
    {
      label: "WhatsApp ↗",
      url: "https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20need%20help."
    },
    {
      label: "Instagram ↗",
      url: "https://instagram.com/user_id"
    }
  ]
};

const STEPS = [
  {
    title: "Install NFC Tools & Scan",
    description: "Download the free NFC Tools app to read and customize your Strata tag.",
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
    listHeading: "After installing",
    points: [
      { text: "Turn on **NFC** in your phone settings (on newer iPhones, NFC stays on automatically).", imgIndex: 0 },
      { text: "Open **NFC Tools** and hold your phone near the tag to test reading it.", imgIndex: 0 }
    ],
    note: {
      type: "tip",
      label: "Where is my NFC sensor?",
      body: "On most Android phones, the NFC sensor sits near the upper back camera. On iPhone, tap the top edge of your phone against the tag."
    },
    youtubeId: "",
    images: [
      "./assets/steps/image_1.webp"
    ]
  },
  {
    title: "Add a Record & Pick Category",
    description: "",
    points: [
      { text: "Open the **Write** tab at the top and tap **Add a record**.", imgIndex: 0 },
      { text: "Choose any category — Website URL, Contact, Wi-Fi, or **Social Media**.", imgIndex: 1 }
    ],
    note: null,
    youtubeId: "",
    images: [
      "./assets/steps/image_2.webp",
      "./assets/steps/image_3.webp"
    ]
  },
  {
    title: "Set Up Your Link",
    description: "Example below links an **Instagram** profile — the same flow works for any option.",
    points: [
      { text: "Select **Instagram** (or whichever platform you prefer).", imgIndex: 0 },
      { text: "Enter your username without the **@** symbol, then tap **OK**.", imgIndex: 1 },
      { text: "Confirm the new entry appears under the **Write** tab.", imgIndex: 2 }
    ],
    note: {
      type: "warn",
      label: "Note: 132-byte limit",
      body: "Keep total record size within the 132-byte limit. Standard usernames and short URLs fit easily."
    },
    youtubeId: "",
    images: [
      "./assets/steps/image_4.webp",
      "./assets/steps/image_5.webp",
      "./assets/steps/image_6.webp"
    ]
  },
  {
    title: "Write to Tag & Test",
    description: "",
    points: [
      { text: "Tap **Write / ... Bytes** and hold your phone steady near the NFC tag.", imgIndex: 0 },
      { text: "Wait for the confirmation checkmark, then close the app and tap your piece to test it.", imgIndex: 1 }
    ],
    note: {
      type: "warn",
      label: "Important: Don't tap Lock tag",
      body: "Avoid tapping 'Lock tag' inside NFC Tools — locking is permanent and prevents rewriting your piece later."
    },
    youtubeId: "",
    images: [
      "./assets/steps/image_7.webp",
      "./assets/steps/image_8.webp"
    ]
  }
];
