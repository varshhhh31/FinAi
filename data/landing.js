import {
  BarChart3,
  Receipt,
  PieChart,
  CreditCard,
  Globe,
  Zap,
} from "lucide-react";

// Stats Data
export const statsData = [
  {
    value: "10K+",
    label: "Active Users",
  },
  {
    value: "₹50M+",
    label: "Transactions Managed",
  },
  {
    value: "99.9%",
    label: "Secure Platform",
  },
  {
    value: "4.9/5",
    label: "User Rating",
  },
];

// Features Data
export const featuresData = [
  {
    icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
    title: "AI Financial Analytics",
    description:
      "Understand your income, expenses, and savings with intelligent insights.",
  },
  {
    icon: <Receipt className="h-8 w-8 text-blue-600" />,
    title: "Expense Tracking",
    description:
      "Track daily expenses automatically and organize them into categories.",
  },
  {
    icon: <PieChart className="h-8 w-8 text-blue-600" />,
    title: "Smart Budget Planning",
    description:
      "Set monthly budgets and receive AI suggestions to improve your savings.",
  },
  {
    icon: <CreditCard className="h-8 w-8 text-blue-600" />,
    title: "Multiple Accounts",
    description:
      "Manage bank accounts, wallets, and cards from one dashboard.",
  },
  {
    icon: <Globe className="h-8 w-8 text-blue-600" />,
    title: "Multi-Currency Support",
    description:
      "Monitor finances in different currencies with live conversion.",
  },
  {
    icon: <Zap className="h-8 w-8 text-blue-600" />,
    title: "AI Recommendations",
    description:
      "Receive personalized financial tips and spending recommendations.",
  },
];

// How It Works
export const howItWorksData = [
  {
    icon: <CreditCard className="h-8 w-8 text-blue-600" />,
    title: "1. Create Your Account",
    description:
      "Sign up securely and connect your financial profile in minutes.",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
    title: "2. Track Income & Expenses",
    description:
      "Monitor all your transactions with automatic categorization.",
  },
  {
    icon: <PieChart className="h-8 w-8 text-blue-600" />,
    title: "3. Improve Your Finances",
    description:
      "Use AI-powered insights to save smarter and achieve financial goals.",
  },
];

// Testimonials
export const testimonialsData = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "FinAI helped me understand where my money was going and improve my monthly savings.",
  },
  {
    name: "Priya Patel",
    role: "Freelancer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "The expense tracking and AI insights are incredibly useful. Managing finances has never been easier.",
  },
  {
    name: "Arjun Reddy",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    quote:
      "A clean interface with powerful analytics. FinAI has become my go-to finance manager.",
  },
];