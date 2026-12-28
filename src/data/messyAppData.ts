export type MessyScreenKey = "cooking" | "menus" | "balance";

export type MessyIconKey =
  | "cooking-pot"
  | "calendar-days"
  | "wallet"
  | "users"
  | "receipt-text"
  | "bike"
  | "globe";

export interface MessyScreenChoice {
  key: MessyScreenKey;
  icon: "cooking-pot" | "calendar-days" | "wallet";
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export interface MessyExtraFeature {
  icon: "users" | "receipt-text" | "bike" | "globe";
  heading: string;
  body: string;
}

export interface MessyStep {
  heading: string;
  body: string;
}

export interface MessyRegionScenario {
  region: string;
  heading: string;
  body: string;
}

export interface MessyFaqItem {
  question: string;
  answer: string;
}

export const MESSY_SEO = {
  title: "Mess Manager App for Meal Plans, Billing & Delivery | Messy",
  description:
    "Manage subscriptions, plan daily menus, check cooking quantities and track payments and deliveries with Messy, a mess manager app for busy kitchens. Try it free.",
  canonicalPath: "/mess-manager",
  canonicalUrl: "https://messmeals.com/mess-manager",
  ogImagePath: "/mess-manager/og-mess-manager.png",
  ogImageUrl: "https://messmeals.com/mess-manager/og-mess-manager.png",
  ogImageAlt: "Messy — A mess manager for busy kitchens",
} as const;

export const MESSY_SCREEN_CHOICES: readonly MessyScreenChoice[] = [
  {
    key: "cooking",
    icon: "cooking-pot",
    label: "Kitchen prep",
    caption:
      "See how many portions to cook for each meal. The totals exclude cancellations and leave days.",
    image: "/mess-manager/cooking-phone.webp",
    alt: "Daily prep checklist with 8 breakfasts, 9 lunches and 7 dinners.",
  },
  {
    key: "menus",
    icon: "calendar-days",
    label: "Weekly menus",
    caption:
      "Plan breakfast, lunch and dinner for each day. Save multiple menus and reuse them next week.",
    image: "/mess-manager/menus-phone.webp",
    alt: "Weekly menu with Tuesday selected.",
  },
  {
    key: "balance",
    icon: "wallet",
    label: "Collections & expenses",
    caption:
      "Record payments and kitchen expenses. Compare money coming in and going out over time.",
    image: "/mess-manager/balance-phone.webp",
    alt: "Example balance dashboard with an empty transaction history.",
  },
];

export const MESSY_EXTRA_FEATURES: readonly MessyExtraFeature[] = [
  {
    icon: "users",
    heading: "Subscriptions",
    body: "Set prices and serving days, filter customers by plan and renew subscriptions.",
  },
  {
    icon: "receipt-text",
    heading: "Billing",
    body: "Review pending dues, generate invoices and issue receipts as customers pay.",
  },
  {
    icon: "bike",
    heading: "Deliveries",
    body: "Assign deliveries to riders. Each rider gets a separate order list. Update the status as meals arrive.",
  },
  {
    icon: "globe",
    heading: "Kitchen website",
    body: "Add your logo and food photos, share a link or connect your own domain. No coding needed.",
  },
];

export const MESSY_STEPS: readonly MessyStep[] = [
  {
    heading: "Set up your kitchen",
    body: "Install Messy and add your business details.",
  },
  {
    heading: "Build your plans",
    body: "Choose the meals, serving days and prices for each plan.",
  },
  {
    heading: "Add customers",
    body: "Match each customer to a plan and add your delivery staff.",
  },
  {
    heading: "Start the day",
    body: "Check your cooking list, assign deliveries and record payments.",
  },
];

export const MESSY_REGIONS: readonly MessyRegionScenario[] = [
  {
    region: "Dubai & the UAE",
    heading: "Office lunches and home deliveries",
    body: "Sending lunch to an office and dinner to an apartment? Check the day’s meals and assign each delivery to a rider.",
  },
  {
    region: "Qatar",
    heading: "Meals around shift changes",
    body: "For a kitchen in Doha serving early and late shifts, check breakfast and dinner counts separately before each batch.",
  },
  {
    region: "Kerala",
    heading: "Daily meals and monthly plans",
    body: "A home kitchen may have both lunch-only and full-day subscribers. Check which plans are active before preparing each meal.",
  },
  {
    region: "Bangalore (Bengaluru)",
    heading: "Weekday tiffins and PG meals",
    body: "If office lunches stop on Friday but PG meals continue, set the serving days for each plan so weekend counts make sense.",
  },
];

export const MESSY_FAQS: readonly MessyFaqItem[] = [
  {
    question: "What is a mess manager app?",
    answer:
      "A mess manager app helps a kitchen keep track of subscribers, menus, meal quantities, payments and deliveries. Messy is designed for owners and kitchen teams.",
  },
  {
    question: "Can I manage monthly subscriptions?",
    answer:
      "Create a meal plan, choose its serving days and price, and assign your customers to it. Filter your customers by plan and renew their subscriptions when they’re due.",
  },
  {
    question: "How do I know how much to cook?",
    answer:
      "Open What to cook and select a date. The list shows meal units for breakfast, lunch, snacks and dinner. It excludes cancellations and leave days.",
  },
  {
    question: "Can I keep track of unpaid bills?",
    answer:
      "Record collections as customers pay. Check pending dues before you follow up, and use the financial overview to review income and expenses.",
  },
  {
    question: "How do I plan a weekly menu?",
    answer:
      "Save more than one menu and reuse it on different days. Choose a day to add the dishes you plan to serve for each meal.",
  },
  {
    question: "Can I assign deliveries to my team?",
    answer:
      "Select deliveries from the day’s list and assign them to a rider. You can then review which meals have been delivered.",
  },
  {
    question: "Can I share my kitchen online?",
    answer:
      "Messy lets you set up a kitchen website with your branding and food photos, then share its link with customers.",
  },
  {
    question: "How can I manage office and home deliveries in Dubai?",
    answer:
      "Check the day’s delivery list and assign the orders to your team. Confirm the right address with your customer before dispatch.",
  },
  {
    question: "How do I plan meals for different shifts in Qatar?",
    answer:
      "Check the breakfast, lunch and dinner totals for the selected date. Use each count to plan a separate kitchen batch.",
  },
  {
    question: "Can I offer weekday lunches alongside a full-week plan?",
    answer:
      "Set up a plan for the days you serve meals. For example, a PG might serve dinner every day, while a home kitchen may offer weekday lunches only.",
  },
  {
    question: "Can I try the app before subscribing?",
    answer: "Yes. Try Messy free and subscribe if it fits your kitchen.",
  },
  {
    question: "Where can I download Messy?",
    answer:
      "Use the Google Play or App Store links below to open the official listing on your device.",
  },
];
