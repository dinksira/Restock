export type ReorderSample = {
  product: string;
  left: number;
  perDay: number;
  suggestion: number | "enough";
};

export type FeatureIcon = "spark" | "timeline" | "shield";

export type Feature = {
  icon: FeatureIcon;
  title: string;
  body: string;
};

export type Step = {
  n: number;
  title: string;
  body: string;
};

export const site = {
  name: "Restock",
  author: "Your Name",
  demoHref: "#try-demo",
  nav: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
  ],
};

export const reorderSample: ReorderSample[] = [
  { product: "Cooking oil 1L", left: 6, perDay: 4, suggestion: 62 },
  { product: "Sugar 5kg", left: 14, perDay: 3, suggestion: 33 },
  { product: "Laundry soap", left: 90, perDay: 5, suggestion: "enough" },
];

export const features: Feature[] = [
  {
    icon: "spark",
    title: "Smart reorder suggestions",
    body: "See what to buy and how much, based on recent sales and supplier delivery time.",
  },
  {
    icon: "timeline",
    title: "Stock timeline",
    body: "Open a product and follow every change that led to today's quantity.",
  },
  {
    icon: "shield",
    title: "Access by role",
    body: "Sales staff, storekeepers and managers each see the tools their job needs.",
  },
];

export const steps: Step[] = [
  { n: 1, title: "Receive", body: "Record a delivery and stock goes up." },
  {
    n: 2,
    title: "Sell",
    body: "Complete a sale. Stock goes down and the invoice is ready.",
  },
  {
    n: 3,
    title: "Restock",
    body: "Turn suggestions into purchase orders.",
  },
];
