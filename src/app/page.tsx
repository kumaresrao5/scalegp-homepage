"use client";

import Image from "next/image";
import { useState } from "react";

/* ─── SVG Icon Components (replacing emojis) ─── */

function IconMyKad() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
    </svg>
  );
}
function IconEMR() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}
function IconInventory() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
function IconBilling() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
    </svg>
  );
}
function IconQR() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
    </svg>
  );
}
function IconReports() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  );
}
function IconTV() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H2.625c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
function IconWhatsApp() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
    </svg>
  );
}
function IconMultiBranch() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
    </svg>
  );
}
function IconDrug() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232 1.232 3.23 0 4.462l-.707.707c-1.232 1.232-3.23 1.232-4.462 0L5 10.837" />
    </svg>
  );
}
function IconEInvoice() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
    </svg>
  );
}
function IconTelehealth() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  );
}
function IconQueue() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  );
}
function IconLoyalty() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
function IconShare() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
    </svg>
  );
}
function IconPackage() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5m14.8.8l-1.402-1.402c-1.232-1.232-3.23-1.232-4.462 0l-3.181 3.181M14.25 3.104c.251.023.501.05.75.082M19.8 15.3v3.45a1.5 1.5 0 01-1.5 1.5H5.7a1.5 1.5 0 01-1.5-1.5v-7.84M9.75 3.104a24.301 24.301 0 014.5 0m-3.75 4.146V11.25h3M3.75 7.5l8.25-3.75 8.25 3.75" />
    </svg>
  );
}

/* ─── Data ─── */

const features = [
  { title: "MyKad Registration", description: "Scan MyKad to auto-fill patient details — name, IC number, address, and DOB. Zero manual entry, zero typos.", icon: <IconMyKad /> },
  { title: "Electronic Medical Records", description: "Complete EMR with consultation notes, diagnosis (ICD-10), prescriptions, and investigation orders. Full patient history at a glance.", icon: <IconEMR /> },
  { title: "Inventory & Dispensary", description: "Batch tracking, expiry alerts, auto-deduction on dispensing, and low-stock notifications. Never dispense expired medication again.", icon: <IconInventory /> },
  { title: "Panel Billing & Claims", description: "Cash, panel, and corporate billing with claim batches, AR aging, and statements. Track every panel invoice from submission to payment.", icon: <IconBilling /> },
  { title: "QR-Code MC & Letters", description: "Generate medical certificates and referral letters with QR verification. Employers scan to verify — no more fake MCs.", icon: <IconQR /> },
  { title: "Reports & Analytics", description: "Daily collections, patient visits, top diagnoses, medication usage, and revenue breakdown. Data-driven decisions for your practice.", icon: <IconReports /> },
  { title: "TV Queue Display", description: "Connect any TV to show a live patient queue board in your waiting area. Patients see their number, reducing counter enquiries.", icon: <IconTV /> },
  { title: "Post-Visit WhatsApp", description: "One-tap composer sends bill, MC, care sheet, follow-up reminders, and review link directly to the patient's WhatsApp after billing.", icon: <IconWhatsApp /> },
  { title: "Google Review Engine", description: "Built-in feedback funnel — 5-star ratings redirect to your Google review page; lower ratings stay private. Track click-through and grow your online presence.", icon: <IconStar /> },
  { title: "Loyalty Rewards", description: "Auto-track visit milestones and reward returning patients. Configurable discount on every Nth visit — drives retention without staff effort.", icon: <IconLoyalty /> },
  { title: "Patient Documents on WhatsApp", description: "Bills, medical certificates, care sheets, and patient education guides become tap-to-view links — no printing, no email, no paper trail to chase.", icon: <IconShare /> },
  { title: "Custom Investigation Packages", description: "Bundle lab tests into branded screening packages with your own pricing. Sell health screenings as one-click add-ons during consultation.", icon: <IconPackage /> },
];

const comingSoon = [
  { title: "Drug Interaction Alerts", description: "Real-time alerts when prescribing medications that may interact. Auto-checks against the patient's existing prescriptions.", icon: <IconDrug /> },
  { title: "LHDN e-Invoice (MyInvois)", description: "Full compliance with LHDN e-Invoice requirements. Auto-generate and submit e-invoices directly from billing.", icon: <IconEInvoice /> },
  { title: "Telehealth Video Consult", description: "Integrated video consultations with secure patient links. Consult remotely without leaving the system.", icon: <IconTelehealth /> },
  { title: "Patient Mobile App", description: "Patients join queue remotely, view their turn, receive notifications, and access their visit history from their phone.", icon: <IconQueue /> },
  { title: "Multi-Branch Management", description: "Manage multiple clinic branches from a single dashboard. Unified inventory, shared patient records, and branch-level reports.", icon: <IconMultiBranch /> },
];

const workflow = [
  { step: "01", title: "Patient Check-In", desc: "Scan MyKad or search existing records. Patient joins the live queue — visible on the TV display board in your waiting area." },
  { step: "02", title: "Consultation", desc: "Doctor views full history, records diagnosis, prescribes medication, generates MC or referral letter — all in one screen." },
  { step: "03", title: "Dispensary", desc: "Pharmacy team receives the prescription, dispenses with batch tracking, prints labels, and stock auto-deducts." },
  { step: "04", title: "Billing & Checkout", desc: "Auto-generated bill with cash, panel, or corporate handling. Receipt printed, claim submitted — patient walks out." },
];

const pricingData = {
  monthly: [
    {
      name: "Starter",
      price: "149",
      description: "For solo GP clinics getting started",
      features: ["1 branch", "Up to 2 users", "Patient registration & queue", "Basic EMR & consultation", "Cash billing & receipts", "MC generation", "Email support"],
      cta: "Request a Demo",
      highlighted: false,
    },
    {
      name: "Professional",
      price: "299",
      description: "For established clinics needing full features",
      features: ["1 branch", "Up to 5 users", "Everything in Starter", "Full inventory & dispensary", "Panel billing & claims (AR aging + statements)", "QR-verified MC & letters", "TV queue display", "Post-visit WhatsApp + patient documents", "Google review engine + loyalty rewards", "Custom investigation packages", "Reports & analytics", "Priority support"],
      cta: "Request a Demo",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "599",
      description: "For multi-branch clinic groups",
      features: ["Unlimited branches", "Unlimited users", "Everything in Professional", "Multi-branch dashboard", "Centralised inventory", "Branch-level reporting", "Custom integrations", "Dedicated account manager", "On-site training"],
      cta: "Contact Sales",
      highlighted: false,
    },
  ],
  yearly: [
    {
      name: "Starter",
      price: "119",
      description: "For solo GP clinics getting started",
      features: ["1 branch", "Up to 2 users", "Patient registration & queue", "Basic EMR & consultation", "Cash billing & receipts", "MC generation", "Email support"],
      cta: "Request a Demo",
      highlighted: false,
      savings: "Save RM 360/yr",
    },
    {
      name: "Professional",
      price: "239",
      description: "For established clinics needing full features",
      features: ["1 branch", "Up to 5 users", "Everything in Starter", "Full inventory & dispensary", "Panel billing & claims (AR aging + statements)", "QR-verified MC & letters", "TV queue display", "Post-visit WhatsApp + patient documents", "Google review engine + loyalty rewards", "Custom investigation packages", "Reports & analytics", "Priority support"],
      cta: "Request a Demo",
      highlighted: true,
      savings: "Save RM 720/yr",
    },
    {
      name: "Enterprise",
      price: "479",
      description: "For multi-branch clinic groups",
      features: ["Unlimited branches", "Unlimited users", "Everything in Professional", "Multi-branch dashboard", "Centralised inventory", "Branch-level reporting", "Custom integrations", "Dedicated account manager", "On-site training"],
      cta: "Contact Sales",
      highlighted: false,
      savings: "Save RM 1,440/yr",
    },
  ],
};

const testimonials = [
  { quote: "We switched from paper records and the difference is night and day. Queue times dropped, billing errors vanished, and my staff love using the system.", name: "Dr. Faizal Rahman", role: "Klinik Care 360, Klang" },
  { quote: "Inventory tracking alone saved us thousands in expired stock every quarter. Panel claims that took hours now take minutes with auto-submission.", name: "Dr. Mei Ling", role: "Klinik Care 360, Puchong" },
  { quote: "Finally a system built for Malaysian GP clinics. No bloat, no unnecessary features — just what we actually need to see patients efficiently.", name: "Dr. Rajan Krishnan", role: "Klinik Keluarga Sri Muda, Shah Alam" },
];

const clinics = ["Klinik Care 360 Puchong", "Klinik Care 360 Klang", "Klinik Keluarga Sri Muda", "Klinik Famili Subang", "Klinik Primer Setia Alam", "Klinik Sihat Seri Kembangan"];

const queuePatients = [
  { no: "A001", name: "Ahmad bin Ismail", ic: "850612-**-5273", status: "Consulting", time: "9:02 AM" },
  { no: "A002", name: "Siti Nurhaliza bt Kamal", ic: "910304-**-6182", status: "Waiting", time: "9:15 AM" },
  { no: "A003", name: "Raj a/l Subramaniam", ic: "780821-**-5491", status: "Waiting", time: "9:22 AM" },
  { no: "A004", name: "Tan Wei Ming", ic: "950117-**-8834", status: "Dispensary", time: "8:45 AM" },
  { no: "A005", name: "Nurul Izzah bt Hassan", ic: "880529-**-7126", status: "Waiting", time: "9:31 AM" },
];

/* ─── Component ─── */

export default function Home() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const plans = pricingData[billingCycle];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Image src="/logo.png" alt="ScaleGP" width={140} height={36} priority />
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-foreground transition-colors">Features</a>
            <a href="#workflow" className="text-sm text-gray-600 hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-foreground transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://cms.scalex.my/login" className="hidden sm:inline-flex text-sm text-gray-600 hover:text-foreground font-medium px-4 py-2 transition-colors">Log In</a>
            <a href="#contact" className="bg-coral hover:bg-coral-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors">Get a Demo</a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-gray-600 hover:text-foreground" aria-label="Menu">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                }
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-foreground py-1">Features</a>
            <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-foreground py-1">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-foreground py-1">Pricing</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-foreground py-1">FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-coral font-medium py-1">Request a Demo</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
              <span className="text-sm text-gray-600">Built for Malaysian GP Clinics</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              The smarter way
              <br />
              <span className="text-gray-400">to run your clinic</span>
              <span className="text-coral">.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-xl mb-8 leading-relaxed">
              From queue to billing, everything in one seamless platform built specifically for Malaysian GP practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="inline-flex items-center justify-center bg-foreground text-white text-base font-medium px-8 py-4 rounded-full hover:bg-gray-800 transition-colors">
                Request a Demo
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a href="#features" className="inline-flex items-center justify-center border border-gray-200 text-base font-medium px-8 py-4 rounded-full hover:bg-gray-50 transition-colors">Explore Features</a>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
              {["SST Compliant", "PDPA Compliant", "Cloud-Based", "MyKad Integration"].map((badge) => (
                <span key={badge} className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Mock Dashboard */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl shadow-gray-200/60 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-100">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-gray-400 ml-2 font-mono">cms.scalex.my — Queue</span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold">Live Queue — Klinik Care 360</div>
                  <div className="text-xs text-gray-400">Monday, 16 Mar 2026 &middot; Dr. Faizal</div>
                </div>
                <span className="text-xs bg-green-50 text-green-600 font-medium px-2.5 py-1 rounded-full">5 patients</span>
              </div>
              <div className="overflow-hidden rounded-xl border border-gray-100">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-left">
                      <th className="px-3 py-2.5 font-medium">No.</th>
                      <th className="px-3 py-2.5 font-medium">Patient Name</th>
                      <th className="px-3 py-2.5 font-medium hidden sm:table-cell">IC</th>
                      <th className="px-3 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queuePatients.map((p) => (
                      <tr key={p.no} className="border-t border-gray-50">
                        <td className="px-3 py-2.5 font-mono font-bold text-foreground">{p.no}</td>
                        <td className="px-3 py-2.5">
                          <div className="font-medium text-foreground">{p.name}</div>
                          <div className="text-gray-400 sm:hidden">{p.ic}</div>
                        </td>
                        <td className="px-3 py-2.5 text-gray-400 hidden sm:table-cell font-mono">{p.ic}</td>
                        <td className="px-3 py-2.5">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${p.status === "Consulting" ? "bg-blue-50 text-blue-600" : p.status === "Dispensary" ? "bg-amber-50 text-amber-600" : "bg-gray-100 text-gray-500"}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-10 px-6 border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[
              { value: "10,000+", label: "Patients Managed" },
              { value: "6", label: "Clinics Onboarded" },
              { value: "50,000+", label: "Consultations Recorded" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 text-center mb-4 uppercase tracking-wider font-medium">Trusted by clinics across Malaysia</p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2">
            {clinics.map((name) => (
              <span key={name} className="text-sm text-gray-500 font-medium whitespace-nowrap">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">See ScaleGP in action<span className="text-coral">.</span></h2>
            <p className="text-gray-500 text-lg">Every screen is designed for speed and simplicity — built for busy clinic workflows.</p>
          </div>

          {/* EMR / Consultation */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-coral text-sm font-medium mb-4">
                <IconEMR />
                Electronic Medical Records
              </div>
              <h3 className="text-2xl font-bold mb-3">Complete patient history, one screen</h3>
              <p className="text-gray-500 leading-relaxed mb-4">View consultation notes, diagnoses, prescriptions, lab results, and visit history all in one place. No more flipping through paper files or switching between systems.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>ICD-10 diagnosis coding with search</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Prescription templates for common cases</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Auto-generated referral letters & MCs</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/40 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-yellow-400" /><span className="w-3 h-3 rounded-full bg-green-400" /></div>
                <span className="text-xs text-gray-400 ml-2 font-mono">cms.scalex.my — Consultation</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm font-semibold">Patient Consultation</div>
                    <div className="text-xs text-gray-400">Ahmad bin Ismail &middot; 850612-**-5273</div>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-600 font-medium px-2.5 py-1 rounded-full">In Progress</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Blood Type</div>
                    <div className="text-sm font-semibold">O+</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Allergies</div>
                    <div className="text-sm font-semibold text-red-500">Penicillin</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Last Visit</div>
                    <div className="text-sm font-semibold">12 Feb</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Chief Complaint</div>
                    <div className="text-sm text-gray-700">Persistent cough for 5 days, mild fever</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Diagnosis (ICD-10)</div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-mono">J06.9</span>
                      <span className="text-sm text-gray-700">Acute upper respiratory infection</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Prescription</div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-700">Amoxicillin 500mg</span>
                        <span className="text-gray-400">TDS x 5 days</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-700">Paracetamol 500mg</span>
                        <span className="text-gray-400">QID PRN</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-700">Dextromethorphan 15mg</span>
                        <span className="text-gray-400">TDS x 3 days</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-coral text-white text-xs font-medium py-2.5 rounded-lg">Generate MC</button>
                  <button className="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2.5 rounded-lg">Send to Dispensary</button>
                </div>
              </div>
            </div>
          </div>

          {/* Inventory & Dispensary */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16 items-center">
            <div className="order-2 lg:order-1 bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/40 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-yellow-400" /><span className="w-3 h-3 rounded-full bg-green-400" /></div>
                <span className="text-xs text-gray-400 ml-2 font-mono">cms.scalex.my — Inventory</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-semibold">Drug Inventory</div>
                  <div className="flex gap-2">
                    <span className="text-xs bg-red-50 text-red-500 font-medium px-2 py-1 rounded-full">3 Low Stock</span>
                    <span className="text-xs bg-amber-50 text-amber-500 font-medium px-2 py-1 rounded-full">2 Expiring</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-gray-100">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-left">
                        <th className="px-3 py-2.5 font-medium">Drug Name</th>
                        <th className="px-3 py-2.5 font-medium">Batch</th>
                        <th className="px-3 py-2.5 font-medium">Stock</th>
                        <th className="px-3 py-2.5 font-medium">Expiry</th>
                        <th className="px-3 py-2.5 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { drug: "Amoxicillin 500mg", batch: "BT-2401", stock: "1,240", expiry: "Dec 2027", status: "OK" },
                        { drug: "Paracetamol 500mg", batch: "BT-2388", stock: "89", expiry: "Mar 2027", status: "Low" },
                        { drug: "Metformin 500mg", batch: "BT-2355", stock: "2,100", expiry: "Jun 2026", status: "Expiring" },
                        { drug: "Amlodipine 5mg", batch: "BT-2390", stock: "45", expiry: "Sep 2027", status: "Low" },
                        { drug: "Omeprazole 20mg", batch: "BT-2410", stock: "780", expiry: "Jan 2028", status: "OK" },
                        { drug: "Cetirizine 10mg", batch: "BT-2398", stock: "32", expiry: "Aug 2027", status: "Low" },
                      ].map((item) => (
                        <tr key={item.batch} className="border-t border-gray-50">
                          <td className="px-3 py-2.5 font-medium text-foreground">{item.drug}</td>
                          <td className="px-3 py-2.5 text-gray-400 font-mono">{item.batch}</td>
                          <td className="px-3 py-2.5 font-medium">{item.stock}</td>
                          <td className="px-3 py-2.5 text-gray-400">{item.expiry}</td>
                          <td className="px-3 py-2.5">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${item.status === "OK" ? "bg-green-50 text-green-600" : item.status === "Low" ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500"}`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-coral text-sm font-medium mb-4">
                <IconInventory />
                Inventory & Dispensary
              </div>
              <h3 className="text-2xl font-bold mb-3">Track every pill, every batch</h3>
              <p className="text-gray-500 leading-relaxed mb-4">Real-time stock levels, batch tracking, expiry alerts, and automatic deduction when dispensing. Know exactly what you have, what&apos;s running low, and what&apos;s about to expire.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Auto-deduct stock on dispensing</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Low stock & expiry notifications</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Batch-level traceability</li>
              </ul>
            </div>
          </div>

          {/* Billing */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-coral text-sm font-medium mb-4">
                <IconBilling />
                Billing & Claims
              </div>
              <h3 className="text-2xl font-bold mb-3">Cash, panel, corporate — all handled</h3>
              <p className="text-gray-500 leading-relaxed mb-4">Auto-generated bills from consultation data. Handle cash payments, panel claims (AIA, Allianz, Prudential, and more), and corporate billing with SST compliance baked in.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Panel claim auto-submission</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>SST-compliant receipts</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Daily revenue reports</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/40 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-yellow-400" /><span className="w-3 h-3 rounded-full bg-green-400" /></div>
                <span className="text-xs text-gray-400 ml-2 font-mono">cms.scalex.my — Billing</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm font-semibold">Invoice #INV-20260316-004</div>
                    <div className="text-xs text-gray-400">Ahmad bin Ismail &middot; Cash Payment</div>
                  </div>
                  <span className="text-xs bg-green-50 text-green-600 font-medium px-2.5 py-1 rounded-full">Paid</span>
                </div>
                <div className="rounded-xl border border-gray-100 overflow-hidden mb-4">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-left">
                        <th className="px-3 py-2.5 font-medium">Item</th>
                        <th className="px-3 py-2.5 font-medium text-right">Qty</th>
                        <th className="px-3 py-2.5 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-50">
                        <td className="px-3 py-2.5">Consultation Fee</td>
                        <td className="px-3 py-2.5 text-right">1</td>
                        <td className="px-3 py-2.5 text-right font-medium">RM 35.00</td>
                      </tr>
                      <tr className="border-t border-gray-50">
                        <td className="px-3 py-2.5">Amoxicillin 500mg (15 caps)</td>
                        <td className="px-3 py-2.5 text-right">15</td>
                        <td className="px-3 py-2.5 text-right font-medium">RM 12.00</td>
                      </tr>
                      <tr className="border-t border-gray-50">
                        <td className="px-3 py-2.5">Paracetamol 500mg (20 tabs)</td>
                        <td className="px-3 py-2.5 text-right">20</td>
                        <td className="px-3 py-2.5 text-right font-medium">RM 4.00</td>
                      </tr>
                      <tr className="border-t border-gray-50">
                        <td className="px-3 py-2.5">Dextromethorphan 15mg (9 tabs)</td>
                        <td className="px-3 py-2.5 text-right">9</td>
                        <td className="px-3 py-2.5 text-right font-medium">RM 6.00</td>
                      </tr>
                      <tr className="border-t border-gray-50">
                        <td className="px-3 py-2.5">MC (1 day)</td>
                        <td className="px-3 py-2.5 text-right">1</td>
                        <td className="px-3 py-2.5 text-right font-medium">RM 0.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                  <span className="text-sm font-semibold">Total</span>
                  <span className="text-lg font-bold">RM 57.00</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-coral text-white text-xs font-medium py-2.5 rounded-lg">Print Receipt</button>
                  <button className="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2.5 rounded-lg">Submit Claim</button>
                </div>
              </div>
            </div>
          </div>

          {/* Reports & Analytics */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1 bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/40 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-yellow-400" /><span className="w-3 h-3 rounded-full bg-green-400" /></div>
                <span className="text-xs text-gray-400 ml-2 font-mono">cms.scalex.my — Dashboard</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-5">
                  <div className="text-sm font-semibold">Today&apos;s Overview</div>
                  <span className="text-xs text-gray-400">Monday, 16 Mar 2026</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: "Patients", value: "47", change: "+12%" },
                    { label: "Revenue", value: "RM 4,230", change: "+8%" },
                    { label: "Claims", value: "18", change: "+5%" },
                    { label: "MC Issued", value: "12", change: "-3%" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-gray-50 rounded-lg p-3">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">{stat.label}</div>
                      <div className="text-lg font-bold">{stat.value}</div>
                      <div className={`text-[11px] font-medium ${stat.change.startsWith("+") ? "text-green-500" : "text-red-400"}`}>{stat.change} vs last Mon</div>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-3">Revenue This Week</div>
                  <div className="flex items-end gap-1.5 h-20">
                    {[65, 48, 72, 55, 80, 45, 90].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className={`w-full rounded-sm ${i === 6 ? "bg-coral" : "bg-gray-200"}`} style={{ height: `${h}%` }} />
                        <span className="text-[9px] text-gray-400">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Top Diagnoses Today</div>
                  <div className="space-y-1.5">
                    {[
                      { name: "Upper Respiratory Infection", count: 14 },
                      { name: "Hypertension follow-up", count: 9 },
                      { name: "Gastritis", count: 7 },
                      { name: "Type 2 Diabetes check", count: 5 },
                    ].map((d) => (
                      <div key={d.name} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{d.name}</span>
                        <span className="text-gray-400 font-mono">{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-coral text-sm font-medium mb-4">
                <IconReports />
                Reports & Analytics
              </div>
              <h3 className="text-2xl font-bold mb-3">Know how your clinic is doing</h3>
              <p className="text-gray-500 leading-relaxed mb-4">Daily collection summaries, patient visit trends, top diagnoses, medication usage, and revenue breakdowns. Make data-driven decisions instead of guessing.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Daily, weekly, monthly views</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Branch-level comparison</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-coral shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Export to CSV or PDF</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything your clinic needs<span className="text-coral">.</span></h2>
            <p className="text-gray-500 text-lg">One integrated system — patient registration, EMR, inventory, billing, and more.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-coral/10 flex items-center justify-center mb-5 text-gray-600 group-hover:text-coral transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-8">
              <h3 className="text-xl font-semibold">Coming Soon</h3>
              <span className="text-xs bg-coral/10 text-coral font-medium px-3 py-1 rounded-full">In Development</span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {comingSoon.map((feature) => (
                <div key={feature.title} className="relative p-6 rounded-2xl border border-dashed border-gray-200 bg-gray-50/50">
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center mb-4 text-gray-400">
                    {feature.icon}
                  </div>
                  <h4 className="text-sm font-semibold mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="workflow" className="py-24 px-6 bg-foreground text-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">From queue to checkout<span className="text-coral">.</span></h2>
            <p className="text-gray-400 text-lg">A seamless daily workflow that keeps your clinic running efficiently.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {workflow.map((item, i) => (
              <div key={item.step} className="relative">
                {i < workflow.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[calc(100%_-_16px)] w-[calc(100%_-_32px)] border-t border-dashed border-gray-700" />
                )}
                <div className="w-12 h-12 rounded-full bg-coral/20 text-coral flex items-center justify-center text-sm font-mono font-bold mb-5">{item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, fair pricing<span className="text-coral">.</span></h2>
            <p className="text-gray-500 text-lg">No hidden fees. Transparent pricing that scales with your clinic.</p>
          </div>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`text-sm font-medium px-5 py-2.5 rounded-full transition-colors ${billingCycle === "monthly" ? "bg-foreground text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`text-sm font-medium px-5 py-2.5 rounded-full transition-colors flex items-center gap-2 ${billingCycle === "yearly" ? "bg-foreground text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
            >
              Yearly
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${billingCycle === "yearly" ? "bg-coral text-white" : "bg-coral/10 text-coral"}`}>
                Save 20%
              </span>
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 rounded-2xl border-2 transition-all ${plan.highlighted ? "border-coral shadow-xl shadow-coral/10 scale-[1.02]" : "border-gray-100 hover:border-gray-200"}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-coral text-white text-xs font-semibold px-4 py-1 rounded-full">Most Popular</div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                  <p className="text-sm text-gray-400">{plan.description}</p>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-sm text-gray-400">RM</span>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-sm text-gray-400">/month</span>
                </div>
                {"savings" in plan && plan.savings && (
                  <p className="text-xs text-coral font-medium mb-4">{plan.savings}</p>
                )}
                {!("savings" in plan) && <div className="mb-4" />}
                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-full text-sm font-medium transition-colors mb-8 ${plan.highlighted ? "bg-coral hover:bg-coral-dark text-white" : "bg-gray-100 hover:bg-gray-200 text-foreground"}`}
                >
                  {plan.cta}
                </a>
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-coral mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold mb-2">How ScaleGP compares<span className="text-coral">.</span></h3>
              <p className="text-gray-500 text-sm">See what you actually get for your money across different providers.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 pr-4 font-semibold text-gray-400 w-[200px]">Feature</th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-bold text-foreground">ScaleGP</div>
                      <div className="text-xs text-gray-400 font-normal">from RM 149/mo</div>
                    </th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-medium text-gray-500">Budget CMS</div>
                      <div className="text-xs text-gray-400 font-normal">RM 10–100/mo</div>
                    </th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-medium text-gray-500">Mid-Range CMS</div>
                      <div className="text-xs text-gray-400 font-normal">RM 125–390/mo</div>
                    </th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-medium text-gray-500">Enterprise CMS</div>
                      <div className="text-xs text-gray-400 font-normal">RM 599+/mo</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Transparent Pricing", scalegp: true, budget: "Varies", mid: false, enterprise: false },
                    { feature: "No Setup Fee", scalegp: true, budget: false, mid: "Varies", enterprise: false },
                    { feature: "No Lock-in Contract", scalegp: true, budget: "Varies", mid: "Varies", enterprise: false },
                    { feature: "MyKad Auto-Registration", scalegp: true, budget: false, mid: true, enterprise: true },
                    { feature: "Full EMR & ICD-10", scalegp: true, budget: false, mid: true, enterprise: true },
                    { feature: "Inventory & Batch Tracking", scalegp: true, budget: false, mid: "Varies", enterprise: true },
                    { feature: "Panel Billing & Claims", scalegp: true, budget: false, mid: true, enterprise: true },
                    { feature: "QR-Verified MC & Letters", scalegp: true, budget: false, mid: false, enterprise: "Varies" },
                    { feature: "TV Queue Display", scalegp: true, budget: false, mid: false, enterprise: "Varies" },
                    { feature: "Post-Visit WhatsApp + Documents", scalegp: true, budget: false, mid: false, enterprise: "Varies" },
                    { feature: "Google Review Engine", scalegp: true, budget: false, mid: false, enterprise: false },
                    { feature: "Loyalty Rewards & Retention", scalegp: true, budget: false, mid: false, enterprise: false },
                    { feature: "Multi-Branch Dashboard", scalegp: "Coming", budget: false, mid: "Varies", enterprise: true },
                    { feature: "Cloud-Based (No Install)", scalegp: true, budget: "Varies", mid: true, enterprise: "Varies" },
                    { feature: "Reports & Analytics", scalegp: true, budget: "Basic", mid: true, enterprise: true },
                    { feature: "Priority Support", scalegp: true, budget: false, mid: "Varies", enterprise: true },
                  ].map((row) => (
                    <tr key={row.feature} className="border-b border-gray-100">
                      <td className="py-3.5 pr-4 text-gray-600 font-medium">{row.feature}</td>
                      {[row.scalegp, row.budget, row.mid, row.enterprise].map((val, i) => (
                        <td key={i} className={`py-3.5 px-3 text-center ${i === 0 ? "bg-coral/5" : ""}`}>
                          {val === true ? (
                            <svg className="w-5 h-5 text-coral mx-auto" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                          ) : val === false ? (
                            <svg className="w-5 h-5 text-gray-200 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                          ) : (
                            <span className="text-xs text-gray-400 font-medium">{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-400 mb-4">Based on publicly available pricing and features as of March 2026. Budget CMS includes Klinify, Arbirage, SihatKu. Mid-range includes kumoDoc, Aoikumo, Cliniko. Enterprise includes PowerClinic, CxSYS, Plato.</p>
              <a href="#contact" className="inline-flex items-center justify-center bg-coral hover:bg-coral-dark text-white text-sm font-medium px-8 py-3.5 rounded-full transition-colors">
                Get More Value — Request a Demo
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by doctors<span className="text-coral">.</span></h2>
            <p className="text-gray-500 text-lg">Hear from doctors who have transformed their practice with ScaleGP.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-8 rounded-2xl bg-white border border-gray-100">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-coral" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-coral/10 text-coral flex items-center justify-center text-sm font-bold">
                    {t.name.split(" ").filter((_, idx) => idx === 0 || idx === t.name.split(" ").length - 1).map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-gray-400 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently asked questions<span className="text-coral">.</span></h2>
            <p className="text-gray-500 text-lg">Common questions from clinic owners considering ScaleGP.</p>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "How long does it take to set up ScaleGP for my clinic?",
                a: "Most clinics are up and running within 1–2 days. We handle the initial setup, data migration from your existing system, and provide on-site or remote training for your staff."
              },
              {
                q: "Can I migrate my existing patient records into ScaleGP?",
                a: "Yes. We support data migration from most major clinic systems used in Malaysia. Our team will handle the migration process to ensure no patient data is lost."
              },
              {
                q: "Is my clinic data safe and PDPA compliant?",
                a: "Absolutely. All data is encrypted at rest and in transit, stored on secure cloud servers, and fully compliant with Malaysia's Personal Data Protection Act (PDPA). We perform regular security audits."
              },
              {
                q: "Do I need to install any software or hardware?",
                a: "ScaleGP is fully cloud-based — you only need a web browser. It works on any computer, tablet, or phone. For MyKad scanning, we support standard USB card readers. For the queue display, any TV with a browser will do."
              },
              {
                q: "What happens if my internet goes down?",
                a: "ScaleGP includes offline resilience for critical functions. Queued patients and in-progress consultations remain accessible. Once connectivity is restored, everything syncs automatically."
              },
              {
                q: "Can I use ScaleGP for panel claims (AIA, Allianz, etc.)?",
                a: "Yes. ScaleGP supports digital panel claim submission for major insurers in Malaysia. Claims that used to take hours of manual work can be submitted in minutes."
              },
              {
                q: "Is there a contract or lock-in period?",
                a: "No. All plans are month-to-month with no lock-in. You can cancel anytime. Annual plans offer a 20% discount but can still be cancelled with a prorated refund."
              },
            ].map((faq, i) => (
              <details key={i} className="group border border-gray-200 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer text-left hover:bg-gray-50 transition-colors">
                  <span className="text-sm font-semibold pr-4">{faq.q}</span>
                  <svg className="w-5 h-5 text-gray-400 shrink-0 transition-transform group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 px-6 bg-foreground text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Get in touch<span className="text-coral">.</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Want to see how ScaleGP works for your clinic? Fill in the form and our team will reach out to schedule a personalised walkthrough.
            </p>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold mb-1">Email</div>
                  <span className="text-gray-400 text-sm">hello@scalex.my</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold mb-1">Response Time</div>
                  <span className="text-gray-400 text-sm">We typically reply within a few hours</span>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <a
                href="https://wa.me/60184004086?text=Hi%2C%20I%27m%20interested%20in%20ScaleGP%20for%20my%20clinic."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1da851] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Or just WhatsApp us directly
              </a>
            </div>
          </div>
          <form className="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Full Name</label>
                <input type="text" placeholder="Dr. Ahmad" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral/40 transition-all" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Phone Number</label>
                <input type="tel" placeholder="01X-XXX XXXX" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral/40 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input type="email" placeholder="doctor@clinic.com" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral/40 transition-all" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Clinic Name</label>
              <input type="text" placeholder="Klinik Care 360" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral/40 transition-all" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">How can we help?</label>
              <textarea rows={3} placeholder="Tell us about your clinic — number of branches, current system, what you're looking for..." className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral/40 transition-all resize-none" />
            </div>
            <button type="submit" className="w-full bg-coral hover:bg-coral-dark text-white font-medium py-3.5 rounded-full transition-colors text-sm mt-2">
              Request a Demo
            </button>
            <p className="text-xs text-gray-500 text-center">We&apos;ll get back to you within 24 hours.</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <Image src="/logo.png" alt="ScaleGP" width={110} height={28} />
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">Clinic management system built for Malaysian GP practices.</p>
              <p className="text-xs text-gray-400 mt-2">by SCALE X AGENCY</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#workflow" className="hover:text-foreground transition-colors">How It Works</a></li>
                <li><a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-foreground transition-colors">About SCALE X</a></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="https://www.pdp.gov.my" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">PDPA Malaysia</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-400">&copy; 2026 ScaleGP by SCALE X AGENCY. All rights reserved.</div>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://wa.me/60184004086" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/60184004086?text=Hi%2C%20I%27m%20interested%20in%20ScaleGP%20for%20my%20clinic."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1da851] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
      </a>
    </div>
  );
}
