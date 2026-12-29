export type MessyScreenKey =
  | "dashboard"
  | "customers"
  | "prep"
  | "menus"
  | "deliveries"
  | "riders";

export type MessyScreenIconKey =
  | "chart-line"
  | "users"
  | "cooking-pot"
  | "calendar-days"
  | "bike"
  | "contact";

export type MessyFeatureIconKey =
  | "users"
  | "calendar-days"
  | "cooking-pot"
  | "bike"
  | "receipt-text"
  | "globe";

export interface MessyScreenChoice {
  key: MessyScreenKey;
  icon: MessyScreenIconKey;
  label: string;
  caption: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MessyFeature {
  icon: MessyFeatureIconKey;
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
    "Run your kitchen with Messy, a mess manager app for subscriptions, daily cooking counts, rider assignments, payments and invoices. Start a free trial.",
  canonicalPath: "/mess-manager",
  canonicalUrl: "https://messmeals.com/mess-manager",
  ogImagePath: "/mess-manager/v2/og.png",
  ogImageUrl: "https://messmeals.com/mess-manager/v2/og.png",
  ogImageAlt: "Messy — A mess manager for busy kitchens",
} as const;

export const MESSY_COPY = {
  hero: {
    heading: "A mess manager for busy kitchens.",
    body: "Messy is a mess manager app for mess owners, tiffin services and home kitchens. See who’s eating today, how many portions to cook and which customers still need to pay.",
  },
  home: {
    heading: "One mess manager for your daily routine.",
    body: "Set the price and serving days for each meal plan. Check your cooking list before lunch, assign deliveries to riders and record payments as they come in.",
    cta: "Explore the mess manager app",
  },
  tour: {
    heading: "See the mess manager app in action",
    intro:
      "Choose a task to see how a kitchen team can use the app throughout the day.",
  },
  sampleNote: "Illustrative screens with sample data",
  featuresTitle: "From a new subscription to the last delivery",
  example: {
    label: "Example kitchen day",
    heading: "How many lunches should you cook?",
    body: "Suppose 45 lunches are scheduled for today. Two customers are on leave and a third cancels lunch. The cooking list shows 42 portions. If one of those customers still needs dinner, check the dinner count separately.",
    formula: "45 scheduled − 2 on leave − 1 cancelled = 42 lunches",
  },
} as const;

export const MESSY_SCREEN_CHOICES: readonly MessyScreenChoice[] = [
  {
    key: "dashboard",
    icon: "chart-line",
    label: "Dashboard",
    caption:
      "Compare collections with kitchen expenses and check how much customers still owe.",
    src: "/mess-manager/v2/dashboard.webp",
    alt: "Sample dashboard with a revenue and expense chart and outstanding dues.",
    width: 780,
    height: 1620,
  },
  {
    key: "customers",
    icon: "users",
    label: "Customers",
    caption:
      "Filter by meal plan, check upcoming renewals and see who has a payment due.",
    src: "/mess-manager/v2/customers.webp",
    alt: "Example customer list showing active plans, renewals and outstanding payments.",
    width: 780,
    height: 1620,
  },
  {
    key: "prep",
    icon: "cooking-pot",
    label: "Kitchen prep",
    caption:
      "Check each batch against the cooking list. The totals exclude cancelled meals and leave days.",
    src: "/mess-manager/v2/prep.webp",
    alt: "Sample cooking list with 96 meal units across breakfast, lunch, snacks and dinner.",
    width: 780,
    height: 1620,
  },
  {
    key: "menus",
    icon: "calendar-days",
    label: "Menus",
    caption:
      "Choose a day to see its dishes, then reuse the menu for another week.",
    src: "/mess-manager/v2/menus.webp",
    alt: "Example weekday menu showing breakfast, lunch and dinner for Tuesday.",
    width: 780,
    height: 1620,
  },
  {
    key: "deliveries",
    icon: "bike",
    label: "Deliveries",
    caption:
      "Check the day’s delivery list and see which meals are still pending.",
    src: "/mess-manager/v2/deliveries.webp",
    alt: "Example delivery list with 36 meals delivered and 12 pending.",
    width: 780,
    height: 1620,
  },
  {
    key: "riders",
    icon: "contact",
    label: "Riders",
    caption:
      "Assign meals to your team. Each rider gets a separate list of orders to deliver.",
    src: "/mess-manager/v2/riders.webp",
    alt: "Three example riders with their assigned and completed deliveries.",
    width: 780,
    height: 1620,
  },
];

export const MESSY_HOME_SCREEN_KEYS: readonly MessyScreenKey[] = [
  "dashboard",
  "customers",
  "prep",
];

export const MESSY_FEATURES: readonly MessyFeature[] = [
  {
    icon: "users",
    heading: "Customers and subscriptions",
    body: "Keep each customer’s details with their meal plan. Set your own prices and serving days, then filter by plan to see who gets weekday lunches or a full day of meals. Check active subscriptions before renewing them.",
  },
  {
    icon: "calendar-days",
    heading: "Daily and weekly menus",
    body: "Save separate menus for different plans. When a customer asks what’s for lunch tomorrow, choose the day and check the dishes. Reuse a weekly menu and change only the meals that need updating.",
  },
  {
    icon: "cooking-pot",
    heading: "Cooking quantities",
    body: "Open “What to cook” for the date you’re preparing. Check breakfast, lunch, snacks and dinner separately. A customer on a lunch-and-dinner plan counts towards two batches, so the customer total alone won’t tell you how much to cook.",
  },
  {
    icon: "bike",
    heading: "Deliveries and rider assignments",
    body: "Open today’s deliveries and assign orders to your riders. Each rider gets their own list. Update the meal status after each drop, then check what’s still pending before the next round.",
  },
  {
    icon: "receipt-text",
    heading: "Payments, invoices and expenses",
    body: "Record customer payments and issue receipts. Generate an invoice when a customer needs a bill. Check outstanding dues separately from the money you’ve already collected, then compare those collections with your kitchen expenses in the financial overview.",
  },
  {
    icon: "globe",
    heading: "Your own kitchen website",
    body: "Add your kitchen’s name, logo and food photos without writing code. Share the website link when a customer asks about your business. If you already own a domain name, you can connect it to your kitchen website.",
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
      "Yes. Add your kitchen’s branding and photos, share the website link and connect your own domain if you have one. You do not need to write code.",
  },
  {
    question: "Can I give customers invoices and receipts?",
    answer:
      "Yes. Generate an invoice for the amount billed. When a customer pays, record the payment and issue a receipt. You can still check which other customers have dues pending.",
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
