"use client";

import Image from "next/image";
import { useState } from "react";
import Stamp from "@/components/Stamp";

/* ─── SVG Icon Components ─── */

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

/* Small ink tick used in lists and tables */
function Tick({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

const whatsAppPath =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

/* ─── Data (product facts — preserve exactly) ─── */

const features = [
  { title: "MyKad Registration", description: "Scan MyKad to auto-fill patient details — name, IC number, address, and DOB. Zero manual entry, zero typos.", icon: <IconMyKad /> },
  { title: "Electronic Medical Records", description: "Complete EMR with consultation notes, diagnosis (ICD-10), prescriptions, and investigation orders. Full patient history at a glance.", icon: <IconEMR /> },
  { title: "Inventory & Dispensary", description: "Batch tracking, expiry alerts, auto-deduction on dispensing, and low-stock notifications. Never dispense expired medication again.", icon: <IconInventory /> },
  { title: "Panel Billing & Claims", description: "Cash, panel, and corporate billing with claim batches, AR aging, and statements. Track every panel invoice from submission to payment.", icon: <IconBilling /> },
  { title: "QR-Code MC & Letters", description: "Generate medical certificates and referral letters with QR verification. Employers scan to verify — no more fake MCs.", icon: <IconQR /> },
  { title: "Reports & Analytics", description: "Daily collections, patient visits, top diagnoses, medication usage, and revenue breakdown. Data-driven decisions for your practice.", icon: <IconReports /> },
  { title: "TV Queue Display", description: "Connect any TV to show a live patient queue board in your waiting area. Patients see their number, reducing counter enquiries.", icon: <IconTV /> },
  { title: "Post-Visit WhatsApp", description: "Once the bill is paid, the receipt and care sheet go to the patient's WhatsApp on their own. Two days later a check-in asks how they feel: \"Unwell\" flags the chat for your staff, \"Better\" gets your feedback link. Sent through Halo, our WhatsApp inbox for clinics.", icon: <IconWhatsApp /> },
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
      features: ["1 branch", "Up to 5 users", "Everything in Starter", "Full inventory & dispensary", "Panel billing & claims (AR aging + statements)", "QR-verified MC & letters", "TV queue display", "Automatic WhatsApp receipts & check-ins", "Google review engine + loyalty rewards", "Custom investigation packages", "Reports & analytics", "Priority support"],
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
      features: ["1 branch", "Up to 5 users", "Everything in Starter", "Full inventory & dispensary", "Panel billing & claims (AR aging + statements)", "QR-verified MC & letters", "TV queue display", "Automatic WhatsApp receipts & check-ins", "Google review engine + loyalty rewards", "Custom investigation packages", "Reports & analytics", "Priority support"],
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

const queuePatients = [
  { no: "A001", name: "Ahmad bin Ismail", ic: "850612-**-5273", status: "Consulting", time: "9:02 AM" },
  { no: "A002", name: "Siti Nurhaliza bt Kamal", ic: "910304-**-6182", status: "Waiting", time: "9:15 AM" },
  { no: "A003", name: "Raj a/l Subramaniam", ic: "780821-**-5491", status: "Waiting", time: "9:22 AM" },
  { no: "A004", name: "Tan Wei Ming", ic: "950117-**-8834", status: "Dispensary", time: "8:45 AM" },
  { no: "A005", name: "Nurul Izzah bt Hassan", ic: "880529-**-7126", status: "Waiting", time: "9:31 AM" },
];

/* The hero ledger: real market rates vs ScaleGP, entered in ink.
   Figures sourced from the public comparison data (as of March 2026). */
const heroLedgerRows = [
  { no: "01", provider: "Budget CMS", detail: "Klinify · Arbirage · SihatKu", monthly: "RM 10–100", lockIn: "Varies", setupFee: "Yes" },
  { no: "02", provider: "Mid-Range CMS", detail: "kumoDoc · Aoikumo · Cliniko", monthly: "RM 125–390", lockIn: "Varies", setupFee: "Varies" },
  { no: "03", provider: "Enterprise CMS", detail: "PowerClinic · CxSYS · Plato", monthly: "RM 599+", lockIn: "Contract", setupFee: "Yes" },
];

const comparisonRows = [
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
];

const faqs = [
  {
    q: "How long does it take to set up ScaleGP for my clinic?",
    a: "Most clinics are up and running within 1–2 days. We handle the initial setup, data migration from your existing system, and provide on-site or remote training for your staff.",
  },
  {
    q: "Can I migrate my existing patient records into ScaleGP?",
    a: "Yes. We support data migration from most major clinic systems used in Malaysia. Our team will handle the migration process to ensure no patient data is lost.",
  },
  {
    q: "Is my clinic data safe and PDPA compliant?",
    a: "Absolutely. All data is encrypted at rest and in transit, stored on secure cloud servers, and fully compliant with Malaysia's Personal Data Protection Act (PDPA). We perform regular security audits.",
  },
  {
    q: "Do I need to install any software or hardware?",
    a: "ScaleGP is fully cloud-based — you only need a web browser. It works on any computer, tablet, or phone. For MyKad scanning, we support standard USB card readers. For the queue display, any TV with a browser will do.",
  },
  {
    q: "What happens if my internet goes down?",
    a: "ScaleGP includes offline resilience for critical functions. Queued patients and in-progress consultations remain accessible. Once connectivity is restored, everything syncs automatically.",
  },
  {
    q: "Can I use ScaleGP for panel claims (AIA, Allianz, etc.)?",
    a: "Yes. ScaleGP supports digital panel claim submission for major insurers in Malaysia. Claims that used to take hours of manual work can be submitted in minutes.",
  },
  {
    q: "Does it work with our clinic's WhatsApp number?",
    a: "Yes, through Halo, our WhatsApp inbox for clinics. You keep your number and the WhatsApp Business app on your phone. ScaleGP sends receipts and the day-2 check-in through it automatically, patient replies land in one inbox the whole front desk can see, and anyone who replies STOP gets no more messages.",
  },
  {
    q: "Is there a contract or lock-in period?",
    a: "No. All plans are month-to-month with no lock-in. You can cancel anytime. Annual plans offer a 20% discount but can still be cancelled with a prorated refund.",
  },
];

/* ─── Shared ledger primitives ─── */

/** Ruled-box chip: sharp corners, hairline border, mono uppercase. */
function Chip({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "ink" | "red" }) {
  const tones = {
    muted: "border-rule text-muted-ink",
    ink: "border-foreground/60 text-foreground",
    red: "border-ledger-red-dark text-ledger-red-dark",
  };
  return (
    <span className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${tones[tone]}`}>
      {children}
    </span>
  );
}

/** Section header: headline over a ruled underline, folio reference at right. */
function FolioHeader({ folio, title, sub }: { folio: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-12">
      <div className="flex items-end justify-between gap-6 border-b-2 border-foreground/70 pb-4">
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">{title}</h2>
        <span className="hidden sm:block shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-ink pb-1.5">{folio}</span>
      </div>
      {sub && <p className="mt-4 max-w-2xl text-muted-ink leading-relaxed">{sub}</p>}
    </div>
  );
}

/** Ledger page chrome for product mockups: a white leaf laid on the desk. */
function LedgerPage({ reference, title, children, spine = false }: { reference: string; title: string; children: React.ReactNode; spine?: boolean }) {
  return (
    <div className={`bg-paper-white border border-rule rounded-[2px] ${spine ? "ledger-spine" : "shadow-page-lift"}`}>
      <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-2.5">
        <span className="font-mono text-[11px] text-muted-ink truncate">{title}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink shrink-0">{reference}</span>
      </div>
      {children}
    </div>
  );
}

/* ─── Page ─── */

export default function Home() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const plans = pricingData[billingCycle];

  return (
    <div className="min-h-screen">
      {/* Navigation — mono labels on a single hairline, no floating bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-rule">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" aria-label="ScaleGP home">
            <Image src="/logo.png" alt="ScaleGP" width={128} height={33} priority />
          </a>
          <div className="hidden md:flex items-center gap-7">
            {[
              ["#features", "Features"],
              ["#workflow", "How It Works"],
              ["#pricing", "Pricing"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="font-mono text-xs uppercase tracking-[0.14em] text-muted-ink hover:text-foreground hover:underline underline-offset-8 decoration-ledger-red decoration-2 transition-colors">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a href="https://cms.scalex.my/login" className="hidden sm:inline-flex font-mono text-xs uppercase tracking-[0.14em] text-muted-ink hover:text-foreground transition-colors">
              Log In
            </a>
            <a href="#contact" className="hidden sm:inline-flex items-center border-[1.5px] border-foreground rounded-[2px] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:bg-foreground hover:text-background transition-colors">
              Get a Demo
            </a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-foreground" aria-label="Menu" aria-expanded={mobileMenuOpen}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-rule px-6 py-4 space-y-1">
            {[
              ["#features", "Features"],
              ["#workflow", "How It Works"],
              ["#pricing", "Pricing"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="block border-b border-rule py-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-ink">
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ledger-red-dark">
              Request a Demo
            </a>
          </div>
        )}
      </nav>

      {/* Hero — the ledger is the first viewport */}
      <section className="pt-28 md:pt-36 pb-16 px-6">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-12 lg:gap-16 items-center">
          <div>
            <div className="mb-7">
              <Chip>Built for Malaysian GP Clinics</Chip>
            </div>
            <h1 className="font-display font-semibold tracking-tight text-balance leading-[1.05] text-[clamp(2.5rem,6vw,4rem)] mb-6">
              Clinic software that shows its numbers<span className="text-ledger-red">.</span>
            </h1>
            <p className="text-muted-ink max-w-xl mb-9 leading-relaxed text-[1.0625rem]">
              ScaleGP runs the full day of a Malaysian GP practice — queue, consultation, dispensary, billing, panel
              claims. We ask you to trust our system with your books, so ours are open: our price is entered in the
              ledger, beside everyone else&apos;s.
            </p>
            <div className="flex flex-wrap items-center gap-8 mb-10">
              <Stamp href="#contact" />
              <a href="#compare" className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground border-b-2 border-foreground/60 pb-1 hover:border-ledger-red transition-colors">
                See the full comparison
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
              {["SST Compliant", "PDPA Compliant", "Cloud-Based", "MyKad Integration"].map((badge) => (
                <span key={badge} className="flex items-center gap-1.5">
                  <Tick className="w-3.5 h-3.5 text-foreground" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* The hero ledger: our row already entered in red ink */}
          <div className="bg-paper-white border border-rule rounded-[2px] ledger-spine">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-foreground">
                Panel — Software Subscriptions
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-ink">FY 2026</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-5 pt-4 pb-3">
              <span className="font-display text-sm font-semibold">Account: Clinic Management System</span>
              <span className="hidden sm:block font-mono text-[11px] text-muted-ink">Compiled Mar 2026</span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-rule text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                  <th className="py-2 pl-5 pr-2 font-medium w-10">No.</th>
                  <th className="py-2 px-2 font-medium">Provider</th>
                  <th className="py-2 px-2 font-medium text-right">Monthly</th>
                  <th className="hidden sm:table-cell py-2 px-2 font-medium">Lock-in</th>
                  <th className="hidden sm:table-cell py-2 pl-2 pr-5 font-medium">Setup fee</th>
                </tr>
              </thead>
              <tbody>
                {heroLedgerRows.map((row) => (
                  <tr key={row.no} className="border-b border-rule">
                    <td className="py-3 pl-5 pr-2 font-mono text-xs text-muted-ink tabular-nums">{row.no}</td>
                    <td className="py-3 px-2">
                      <div className="font-medium text-foreground text-[0.9375rem]">{row.provider}</div>
                      <div className="font-mono text-[10px] text-muted-ink mt-0.5">{row.detail}</div>
                    </td>
                    <td className="py-3 px-2 text-right font-mono text-[0.8125rem] tabular-nums text-foreground whitespace-nowrap">{row.monthly}</td>
                    <td className="hidden sm:table-cell py-3 px-2 font-mono text-[0.8125rem] text-muted-ink">{row.lockIn}</td>
                    <td className="hidden sm:table-cell py-3 pl-2 pr-5 font-mono text-[0.8125rem] text-muted-ink">{row.setupFee}</td>
                  </tr>
                ))}
                {/* Our row — entered in red ink, stamped */}
                <tr className="text-ledger-red-dark" style={{ borderTop: "3px double rgba(22,34,62,0.5)" }}>
                  <td className="py-4 pl-5 pr-2 font-mono text-xs tabular-nums">04</td>
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-semibold text-[0.9375rem]">ScaleGP</span>
                      <span className="animate-stamp-in inline-flex -rotate-6 border-[1.5px] border-ledger-red-dark px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em]">
                        Entered
                      </span>
                    </div>
                    <div className="hidden sm:block font-mono text-[10px] mt-0.5 opacity-80">by SCALE X — this page</div>
                    <div className="sm:hidden font-mono text-[10px] mt-0.5">No lock-in · No setup fee</div>
                  </td>
                  <td className="py-4 px-2 text-right font-mono text-[0.8125rem] font-semibold tabular-nums whitespace-nowrap">from RM 149</td>
                  <td className="hidden sm:table-cell py-4 px-2 font-mono text-[0.8125rem] font-medium">None</td>
                  <td className="hidden sm:table-cell py-4 pl-2 pr-5 font-mono text-[0.8125rem] font-medium">None</td>
                </tr>
              </tbody>
            </table>
            <div className="border-t border-rule px-5 py-2.5">
              <p className="font-mono text-[10px] text-muted-ink">
                Compiled from publicly available pricing, March 2026. Full ruled comparison below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Built-for-Malaysia strip — ruled cells, no invented metrics */}
      <section className="border-y border-rule bg-paper-white px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {[
            { value: "MyKad", label: "Native registration" },
            { value: "ICD-10", label: "Diagnosis coding" },
            { value: "SST + PDPA", label: "Compliant" },
            { value: "Cloud", label: "Nothing to install" },
          ].map((stat, i) => (
            <div key={stat.label} className={`px-6 py-7 border-rule ${i < 3 ? "md:border-r" : ""} ${i % 2 === 0 ? "border-r md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""}`}>
              <div className="font-display text-2xl md:text-[1.75rem] font-semibold text-foreground">{stat.value}</div>
              <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Product showcase — the day's work, screen by screen */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <FolioHeader
            folio="Folio 02 · Product"
            title={
              <>
                The day&apos;s work, screen by screen<span className="text-ledger-red">.</span>
              </>
            }
            sub="Consultation to dispensary to billing to the day's totals — every screen built for the pace of a working clinic."
          />

          {/* EMR / Consultation */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-16 items-center">
            <div>
              <div className="flex items-center gap-2.5 text-foreground mb-4">
                <IconEMR />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">Electronic Medical Records</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">Complete patient history, one screen</h3>
              <p className="text-muted-ink leading-relaxed mb-5">
                Consultation notes, diagnoses, prescriptions, lab results, and visit history in one place. No flipping
                through paper files, no switching between systems.
              </p>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                {["ICD-10 diagnosis coding with search", "Prescription templates for common cases", "Auto-generated referral letters & MCs"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Tick className="w-4 h-4 text-foreground shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <LedgerPage reference="Consult" title="app.scalegp.my — Consultation">
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="text-sm font-semibold">Patient Consultation</div>
                    <div className="font-mono text-[11px] text-muted-ink mt-0.5">Ahmad bin Ismail · 850612-**-5273</div>
                  </div>
                  <Chip tone="ink">In Progress</Chip>
                </div>
                <div className="grid grid-cols-3 gap-2.5 mb-3">
                  {[
                    { label: "Blood Type", value: "O+" },
                    { label: "Allergies", value: "Penicillin", alert: true },
                    { label: "Last Visit", value: "12 Feb" },
                  ].map((f) => (
                    <div key={f.label} className="border border-rule rounded-[2px] p-2.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-1">{f.label}</div>
                      <div className={`text-sm font-semibold ${f.alert ? "text-ledger-red-dark" : ""}`}>{f.value}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5">
                  <div className="border border-rule rounded-[2px] p-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-1">Chief Complaint</div>
                    <div className="text-sm">Persistent cough for 5 days, mild fever</div>
                  </div>
                  <div className="border border-rule rounded-[2px] p-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-1">Diagnosis (ICD-10)</div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs border border-rule px-1.5 py-0.5">J06.9</span>
                      <span className="text-sm">Acute upper respiratory infection</span>
                    </div>
                  </div>
                  <div className="border border-rule rounded-[2px] p-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-1.5">Prescription</div>
                    <div className="space-y-1.5">
                      {[
                        ["Amoxicillin 500mg", "TDS x 5 days"],
                        ["Paracetamol 500mg", "QID PRN"],
                        ["Dextromethorphan 15mg", "TDS x 3 days"],
                      ].map(([drug, dose]) => (
                        <div key={drug} className="flex items-center justify-between text-xs">
                          <span>{drug}</span>
                          <span className="font-mono text-muted-ink">{dose}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <span className="flex-1 bg-foreground text-background text-center font-mono text-[11px] uppercase tracking-[0.1em] py-2.5 rounded-[2px]">Generate MC</span>
                  <span className="flex-1 border border-foreground/50 text-foreground text-center font-mono text-[11px] uppercase tracking-[0.1em] py-2.5 rounded-[2px]">Send to Dispensary</span>
                </div>
              </div>
            </LedgerPage>
          </div>

          {/* Inventory & Dispensary */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-16 items-center">
            <div className="order-2 lg:order-1">
              <LedgerPage reference="Stock" title="app.scalegp.my — Inventory">
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="text-sm font-semibold">Drug Inventory</div>
                    <div className="flex gap-2">
                      <Chip tone="red">3 Low Stock</Chip>
                      <Chip>2 Expiring</Chip>
                    </div>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-y border-rule text-left font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink">
                        <th className="py-2 pr-2 font-medium">Drug Name</th>
                        <th className="hidden sm:table-cell py-2 px-2 font-medium">Batch</th>
                        <th className="py-2 px-2 font-medium text-right">Stock</th>
                        <th className="py-2 px-2 font-medium">Expiry</th>
                        <th className="py-2 pl-2 font-medium">Status</th>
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
                        <tr key={item.batch} className="border-b border-rule/60">
                          <td className="py-2.5 pr-2 font-medium">{item.drug}</td>
                          <td className="hidden sm:table-cell py-2.5 px-2 font-mono text-muted-ink">{item.batch}</td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums">{item.stock}</td>
                          <td className="py-2.5 px-2 font-mono text-muted-ink whitespace-nowrap">{item.expiry}</td>
                          <td className={`py-2.5 pl-2 font-mono text-[10px] uppercase tracking-[0.1em] ${item.status === "Low" ? "font-semibold text-ledger-red-dark" : "text-muted-ink"}`}>
                            {item.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </LedgerPage>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-2.5 text-foreground mb-4">
                <IconInventory />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">Inventory & Dispensary</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">Track every pill, every batch</h3>
              <p className="text-muted-ink leading-relaxed mb-5">
                Real-time stock levels, batch tracking, expiry alerts, and automatic deduction when dispensing. Know
                exactly what you have, what&apos;s running low, and what&apos;s about to expire.
              </p>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                {["Auto-deduct stock on dispensing", "Low stock & expiry notifications", "Batch-level traceability"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Tick className="w-4 h-4 text-foreground shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Billing */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-16 items-center">
            <div>
              <div className="flex items-center gap-2.5 text-foreground mb-4">
                <IconBilling />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">Billing & Claims</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">Cash, panel, corporate — all handled</h3>
              <p className="text-muted-ink leading-relaxed mb-5">
                Auto-generated bills from consultation data. Handle cash payments, panel claims (AIA, Allianz,
                Prudential, and more), and corporate billing with SST compliance baked in.
              </p>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                {["Panel claim auto-submission", "SST-compliant receipts", "Daily revenue reports"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Tick className="w-4 h-4 text-foreground shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <LedgerPage reference="Bill" title="app.scalegp.my — Billing">
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="text-sm font-semibold font-mono">INV-20260316-004</div>
                    <div className="font-mono text-[11px] text-muted-ink mt-0.5">Ahmad bin Ismail · Cash Payment</div>
                  </div>
                  <Chip tone="ink">Paid</Chip>
                </div>
                <table className="w-full text-xs mb-3">
                  <thead>
                    <tr className="border-y border-rule text-left font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink">
                      <th className="py-2 pr-2 font-medium">Item</th>
                      <th className="py-2 px-2 font-medium text-right">Qty</th>
                      <th className="py-2 pl-2 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Consultation Fee", "1", "RM 35.00"],
                      ["Amoxicillin 500mg (15 caps)", "15", "RM 12.00"],
                      ["Paracetamol 500mg (20 tabs)", "20", "RM 4.00"],
                      ["Dextromethorphan 15mg (9 tabs)", "9", "RM 6.00"],
                      ["MC (1 day)", "1", "RM 0.00"],
                    ].map(([item, qty, amount]) => (
                      <tr key={item} className="border-b border-rule/60">
                        <td className="py-2.5 pr-2">{item}</td>
                        <td className="py-2.5 px-2 text-right font-mono tabular-nums text-muted-ink">{qty}</td>
                        <td className="py-2.5 pl-2 text-right font-mono tabular-nums">{amount}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ borderTop: "3px double rgba(22,34,62,0.5)" }}>
                      <td className="py-3 pr-2 font-semibold text-sm" colSpan={2}>
                        Total
                      </td>
                      <td className="py-3 pl-2 text-right font-mono text-base font-semibold tabular-nums text-ledger-red-dark">RM 57.00</td>
                    </tr>
                  </tfoot>
                </table>
                <div className="flex gap-2">
                  <span className="flex-1 bg-foreground text-background text-center font-mono text-[11px] uppercase tracking-[0.1em] py-2.5 rounded-[2px]">Print Receipt</span>
                  <span className="flex-1 border border-foreground/50 text-foreground text-center font-mono text-[11px] uppercase tracking-[0.1em] py-2.5 rounded-[2px]">Submit Claim</span>
                </div>
              </div>
            </LedgerPage>
          </div>

          {/* Reports & Analytics */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="order-2 lg:order-1">
              <LedgerPage reference="Day sheet" title="app.scalegp.my — Dashboard">
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="text-sm font-semibold">Today&apos;s Overview</div>
                    <span className="font-mono text-[11px] text-muted-ink">Mon, 16 Mar 2026</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-rule rounded-[2px] mb-3">
                    {[
                      { label: "Patients", value: "47", change: "+12%" },
                      { label: "Revenue", value: "RM 4,230", change: "+8%" },
                      { label: "Claims", value: "18", change: "+5%" },
                      { label: "MC Issued", value: "12", change: "−3%" },
                    ].map((stat, i) => (
                      <div key={stat.label} className={`p-2.5 border-rule ${i < 3 ? "sm:border-r" : ""} ${i % 2 === 0 ? "border-r sm:border-r" : ""} ${i < 2 ? "border-b sm:border-b-0" : ""}`}>
                        <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-1">{stat.label}</div>
                        <div className="font-mono text-base font-semibold tabular-nums">{stat.value}</div>
                        <div className="font-mono text-[10px] tabular-nums text-muted-ink">{stat.change} vs last Mon</div>
                      </div>
                    ))}
                  </div>
                  <div className="border border-rule rounded-[2px] p-2.5 mb-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-3">Revenue This Week</div>
                    <div className="flex gap-1.5 h-24">
                      {[65, 48, 72, 55, 80, 45, 90].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end items-center gap-1">
                          <div className={`w-full ${i === 6 ? "bg-ledger-red" : "bg-rule"}`} style={{ height: `${h}%` }} />
                          <span className="font-mono text-[9px] text-muted-ink">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border border-rule rounded-[2px] p-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink mb-2">Top Diagnoses Today</div>
                    <div className="space-y-1.5">
                      {[
                        { name: "Upper Respiratory Infection", count: 14 },
                        { name: "Hypertension follow-up", count: 9 },
                        { name: "Gastritis", count: 7 },
                        { name: "Type 2 Diabetes check", count: 5 },
                      ].map((d) => (
                        <div key={d.name} className="flex items-center justify-between text-xs">
                          <span>{d.name}</span>
                          <span className="font-mono tabular-nums text-muted-ink">{d.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </LedgerPage>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-2.5 text-foreground mb-4">
                <IconReports />
                <span className="font-mono text-xs uppercase tracking-[0.14em]">Reports & Analytics</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">Know how your clinic is doing</h3>
              <p className="text-muted-ink leading-relaxed mb-5">
                Daily collection summaries, patient visit trends, top diagnoses, medication usage, and revenue
                breakdowns. Make data-driven decisions instead of guessing.
              </p>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                {["Daily, weekly, monthly views", "Branch-level comparison", "Export to CSV or PDF"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Tick className="w-4 h-4 text-foreground shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features — the register */}
      <section id="features" className="py-20 md:py-24 px-6 bg-paper-white border-y border-rule scroll-mt-16">
        <div className="max-w-[1200px] mx-auto">
          <FolioHeader
            folio="Folio 03 · Register"
            title={
              <>
                The register of features<span className="text-ledger-red">.</span>
              </>
            }
            sub="Every line below is shipped and in daily use at a working clinic. Nothing on this page is a roadmap dressed up as a product — what isn't ready yet is filed separately, below."
          />
          <div className="grid md:grid-cols-2 md:gap-x-14 border-t border-rule">
            {features.map((feature, i) => (
              <div key={feature.title} className="flex gap-4 border-b border-rule py-6">
                <span className="font-mono text-xs text-muted-ink tabular-nums pt-1 w-7 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-foreground shrink-0 pt-0.5">{feature.icon}</span>
                <div>
                  <h3 className="font-display text-[1.0625rem] font-medium mb-1.5">{feature.title}</h3>
                  <p className="text-sm text-muted-ink leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Coming soon — entered, not yet posted */}
          <div className="mt-14">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-display text-xl font-semibold">In development</h3>
              <Chip>Not yet posted</Chip>
            </div>
            <p className="text-sm text-muted-ink mb-6 max-w-2xl">
              Entered in the book, not yet delivered — we&apos;d rather label these honestly than tick them early.
            </p>
            <div className="grid md:grid-cols-2 md:gap-x-14 border-t border-dashed border-rule">
              {comingSoon.map((feature, i) => (
                <div key={feature.title} className="flex gap-4 border-b border-dashed border-rule py-5 text-muted-ink">
                  <span className="font-mono text-xs tabular-nums pt-1 w-7 shrink-0">{String(features.length + i + 1).padStart(2, "0")}</span>
                  <span className="shrink-0 pt-0.5 opacity-70">{feature.icon}</span>
                  <div>
                    <h4 className="font-display text-[1.0625rem] font-medium mb-1.5 text-foreground/80">{feature.title}</h4>
                    <p className="text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works — a day at the counter, with the live queue page */}
      <section id="workflow" className="py-20 md:py-24 px-6 scroll-mt-16">
        <div className="max-w-[1200px] mx-auto">
          <FolioHeader
            folio="Folio 04 · Day sheet"
            title={
              <>
                From queue to checkout<span className="text-ledger-red">.</span>
              </>
            }
            sub="The daily workflow of a GP clinic, in the order it actually happens at the counter."
          />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="border-t border-rule">
              {workflow.map((item) => (
                <div key={item.step} className="flex gap-5 border-b border-rule py-6">
                  <span className="font-mono text-sm font-semibold tabular-nums text-ledger-red-dark pt-0.5 w-8 shrink-0">{item.step}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-1.5">{item.title}</h3>
                    <p className="text-sm text-muted-ink leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <LedgerPage reference="Queue" title="app.scalegp.my — Queue" spine>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="text-sm font-semibold">Live Queue — Klinik Care 360</div>
                    <div className="font-mono text-[11px] text-muted-ink mt-0.5">Monday, 16 Mar 2026 · Dr. Faizal</div>
                  </div>
                  <Chip tone="ink">5 patients</Chip>
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-y border-rule text-left font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink">
                      <th className="py-2 pr-2 font-medium">No.</th>
                      <th className="py-2 px-2 font-medium">Patient Name</th>
                      <th className="py-2 px-2 font-medium hidden sm:table-cell">IC</th>
                      <th className="py-2 pl-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queuePatients.map((p) => (
                      <tr key={p.no} className="border-b border-rule/60">
                        <td className="py-2.5 pr-2 font-mono font-semibold tabular-nums">{p.no}</td>
                        <td className="py-2.5 px-2">
                          <div className="font-medium">{p.name}</div>
                          <div className="font-mono text-muted-ink sm:hidden mt-0.5">{p.ic}</div>
                        </td>
                        <td className="py-2.5 px-2 font-mono text-muted-ink hidden sm:table-cell">{p.ic}</td>
                        <td className={`py-2.5 pl-2 font-mono text-[10px] uppercase tracking-[0.1em] ${p.status === "Consulting" ? "font-semibold text-ledger-red-dark" : "text-muted-ink"}`}>
                          {p.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="font-mono text-[10px] text-muted-ink mt-3">
                  Mirrored live on the waiting-room TV display. Works offline; syncs on reconnect.
                </p>
              </div>
            </LedgerPage>
          </div>
        </div>
      </section>

      {/* Pricing — the rate card */}
      <section id="pricing" className="py-20 md:py-24 px-6 bg-paper-white border-y border-rule scroll-mt-16">
        <div className="max-w-[1200px] mx-auto">
          <FolioHeader
            folio="Folio 05 · Rate card"
            title={
              <>
                Simple, fair pricing<span className="text-ledger-red">.</span>
              </>
            }
            sub="Month-to-month, no lock-in, cancel anytime. Annual plans take 20% off and still refund pro-rata if you cancel. No hidden fees — the rate below is the rate."
          />

          {/* Billing cycle toggle — ruled segmented control */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex border border-foreground/60 rounded-[2px] overflow-hidden" role="group" aria-label="Billing cycle">
              <button
                onClick={() => setBillingCycle("monthly")}
                aria-pressed={billingCycle === "monthly"}
                className={`px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${billingCycle === "monthly" ? "bg-foreground text-background" : "text-muted-ink hover:text-foreground"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                aria-pressed={billingCycle === "yearly"}
                className={`px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] border-l border-foreground/60 transition-colors ${billingCycle === "yearly" ? "bg-foreground text-background" : "text-muted-ink hover:text-foreground"}`}
              >
                Yearly · −20%
              </button>
            </div>
          </div>

          {/* Plan leaves */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-paper-white rounded-[2px] p-7 ${
                  plan.highlighted
                    ? "border border-foreground outline outline-1 outline-offset-2 outline-foreground shadow-page-lift"
                    : "border border-rule shadow-page-lift"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-6 bg-paper-white px-1.5">
                    <Chip tone="red">Most Popular</Chip>
                  </div>
                )}
                <div className="border-b border-rule pb-5 mb-5">
                  <h3 className="font-display text-lg font-semibold mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-ink mb-5">{plan.description}</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-sm text-muted-ink">RM</span>
                    <span className="font-mono text-[2.75rem] leading-none font-semibold tabular-nums">{plan.price}</span>
                    <span className="font-mono text-sm text-muted-ink">/mo</span>
                  </div>
                  {"savings" in plan && plan.savings && (
                    <p className="font-mono text-xs font-medium text-ledger-red-dark tabular-nums mt-2.5">{plan.savings}</p>
                  )}
                </div>
                <ul className="space-y-2.5 mb-7">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-ink">
                      <Tick className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center rounded-[2px] py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    plan.highlighted
                      ? "bg-foreground text-background hover:opacity-90"
                      : "border-[1.5px] border-foreground text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>

          {/* Full comparison — the ledger's centerpiece, ruled and dated */}
          <div id="compare" className="mt-20 max-w-5xl mx-auto scroll-mt-24">
            <div className="mb-8">
              <h3 className="font-display text-2xl md:text-3xl font-semibold mb-2">
                The full comparison, ruled and dated<span className="text-ledger-red">.</span>
              </h3>
              <p className="text-muted-ink text-sm max-w-2xl">
                What you actually get for the money, against named providers. Our column is ticked in red ink; where a
                competitor&apos;s public materials don&apos;t say, the cell stays blank — we don&apos;t fill in other
                people&apos;s ledgers.
              </p>
            </div>
            <div className="bg-paper-white border border-rule rounded-[2px] shadow-page-lift overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="border-b-2 border-foreground/70 text-left">
                    <th className="py-4 pl-5 pr-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink font-medium w-[220px]">Feature</th>
                    <th className="py-4 px-3 text-center bg-background/60">
                      <div className="font-display font-semibold">ScaleGP</div>
                      <div className="font-mono text-[10px] text-muted-ink font-normal tabular-nums mt-0.5">from RM 149/mo</div>
                    </th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-medium text-muted-ink">Budget CMS</div>
                      <div className="font-mono text-[10px] text-muted-ink font-normal tabular-nums mt-0.5">RM 10–100/mo</div>
                    </th>
                    <th className="py-4 px-3 text-center">
                      <div className="font-medium text-muted-ink">Mid-Range CMS</div>
                      <div className="font-mono text-[10px] text-muted-ink font-normal tabular-nums mt-0.5">RM 125–390/mo</div>
                    </th>
                    <th className="py-4 px-3 pr-5 text-center">
                      <div className="font-medium text-muted-ink">Enterprise CMS</div>
                      <div className="font-mono text-[10px] text-muted-ink font-normal tabular-nums mt-0.5">RM 599+/mo</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="border-b border-rule last:border-b-0">
                      <td className="py-3.5 pl-5 pr-4 font-medium">{row.feature}</td>
                      {[row.scalegp, row.budget, row.mid, row.enterprise].map((val, i) => (
                        <td key={i} className={`py-3.5 px-3 text-center ${i === 0 ? "bg-background/60" : ""} ${i === 3 ? "pr-5" : ""}`}>
                          {val === true ? (
                            <Tick className={`w-4 h-4 mx-auto ${i === 0 ? "text-ledger-red-dark" : "text-muted-ink"}`} />
                          ) : val === false ? (
                            <span aria-label="Not offered" className="font-mono text-rule select-none">
                              —
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-muted-ink">{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="border-t border-rule px-5 py-3">
                <p className="font-mono text-[10px] text-muted-ink leading-relaxed">
                  Based on publicly available pricing and features as of March 2026. Budget CMS: Klinify, Arbirage,
                  SihatKu. Mid-range: kumoDoc, Aoikumo, Cliniko. Enterprise: PowerClinic, CxSYS, Plato.
                </p>
              </div>
            </div>
            <div className="mt-10 text-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-foreground text-background rounded-[2px] px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
              >
                Request a Demo
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why we built this — the honest memo */}
      <section id="why" className="py-20 md:py-24 px-6 scroll-mt-16">
        <div className="max-w-3xl mx-auto">
          <div className="mb-3">
            <Chip>Founding partners welcome</Chip>
          </div>
          <FolioHeader
            folio="Folio 06 · Memo"
            title={
              <>
                Built inside a working clinic<span className="text-ledger-red">.</span>
              </>
            }
            sub="Not another SaaS pitch — every feature here exists because the clinic actually needed it."
          />
          <div className="border-t border-rule mb-12">
            {[
              {
                title: "Live in a real GP clinic",
                body: "ScaleGP runs daily at a working Malaysian GP practice — patient registration, billing, panel claims, dispensary, the lot. We use what we ship.",
              },
              {
                title: "Ship every week",
                body: "When the clinic team hits a rough edge, we usually fix it the same week. Friction at the front desk is what shapes the roadmap — not enterprise feature lists.",
              },
              {
                title: "Honest about the early stage",
                body: "No fake numbers, no fluff testimonials — you'll notice this page doesn't have any. We're early. Onboard now and we'll work directly with you to make ScaleGP fit your clinic.",
              },
            ].map((entry, i) => (
              <div key={entry.title} className="flex gap-5 border-b border-rule py-6">
                <span className="font-mono text-xs text-muted-ink tabular-nums pt-1 w-7 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1.5">{entry.title}</h3>
                  <p className="text-sm text-muted-ink leading-relaxed">{entry.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-paper-white border border-rule rounded-[2px] ledger-spine p-8 text-center">
            <h3 className="font-display text-xl font-semibold mb-2">Be one of our first clinic partners</h3>
            <p className="text-sm text-muted-ink mb-6 max-w-xl mx-auto leading-relaxed">
              We&apos;re onboarding a small group of Malaysian GP clinics this year — direct access to the team, custom
              feature requests, and locked-in launch pricing.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center border-[1.5px] border-foreground rounded-[2px] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Get a Demo
            </a>
          </div>
        </div>
      </section>

      {/* FAQ — ruled rows */}
      <section id="faq" className="py-20 md:py-24 px-6 bg-paper-white border-y border-rule scroll-mt-16">
        <div className="max-w-3xl mx-auto">
          <FolioHeader
            folio="Folio 07 · Q&A"
            title={
              <>
                Questions, answered plainly<span className="text-ledger-red">.</span>
              </>
            }
            sub="Common questions from clinic owners considering ScaleGP."
          />
          <div className="border-t border-rule">
            {faqs.map((faq, i) => (
              <details key={i} className="group border-b border-rule">
                <summary className="flex items-baseline gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-xs text-muted-ink tabular-nums w-7 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.0625rem] font-medium flex-1 pr-4">{faq.q}</span>
                  <span className="font-mono text-lg text-muted-ink shrink-0 transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="pb-5 pl-11 pr-8 text-sm text-muted-ink leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact — open an entry */}
      <section id="contact" className="py-20 md:py-24 px-6 scroll-mt-16">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <FolioHeader
              folio="Folio 08 · New entry"
              title={
                <>
                  Open an entry for your clinic<span className="text-ledger-red">.</span>
                </>
              }
              sub="Fill in the form and our team will reach out to schedule a personalised walkthrough for your clinic."
            />
            <div className="border-t border-rule">
              <div className="flex items-baseline gap-4 border-b border-rule py-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink w-28 shrink-0">Email</span>
                <a href="mailto:hello@scalex.my" className="font-mono text-sm hover:underline underline-offset-4 decoration-ledger-red">
                  hello@scalex.my
                </a>
              </div>
              <div className="flex items-baseline gap-4 border-b border-rule py-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink w-28 shrink-0">Response</span>
                <span className="text-sm text-muted-ink">We typically reply within a few hours</span>
              </div>
              <div className="flex items-baseline gap-4 border-b border-rule py-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink w-28 shrink-0">WhatsApp</span>
                <a
                  href="https://wa.me/60184004086?text=Hi%2C%20I%27m%20interested%20in%20ScaleGP%20for%20my%20clinic."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm hover:underline underline-offset-4 decoration-ledger-red"
                >
                  <svg className="w-4 h-4 text-[#1da851]" fill="currentColor" viewBox="0 0 24 24">
                    <path d={whatsAppPath} />
                  </svg>
                  Message us directly
                </a>
              </div>
            </div>
          </div>

          <form className="bg-paper-white border border-rule rounded-[2px] ledger-spine p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-rule pb-3 -mt-1">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]">Demo Request Form</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">SGP-2026</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="cf-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mb-1">
                  Full Name
                </label>
                <input id="cf-name" name="name" type="text" placeholder="Dr. Ahmad" className="ledger-input" />
              </div>
              <div>
                <label htmlFor="cf-phone" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mb-1">
                  Phone Number
                </label>
                <input id="cf-phone" name="phone" type="tel" placeholder="01X-XXX XXXX" className="ledger-input" />
              </div>
            </div>
            <div>
              <label htmlFor="cf-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mb-1">
                Email
              </label>
              <input id="cf-email" name="email" type="email" placeholder="doctor@clinic.com" className="ledger-input" />
            </div>
            <div>
              <label htmlFor="cf-clinic" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mb-1">
                Clinic Name
              </label>
              <input id="cf-clinic" name="clinic" type="text" placeholder="Klinik Care 360" className="ledger-input" />
            </div>
            <div>
              <label htmlFor="cf-message" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mb-1">
                How can we help?
              </label>
              <textarea
                id="cf-message"
                name="message"
                rows={3}
                placeholder="Tell us about your clinic — number of branches, current system, what you're looking for..."
                className="ledger-input resize-none"
              />
            </div>
            <div className="flex flex-col items-center gap-3 pt-2">
              <Stamp as="button" label="Request" sublabel="a Demo" />
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">We reply within 24 hours</p>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 pt-14 pb-10 border-t border-rule bg-paper-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <Image src="/logo.png" alt="ScaleGP" width={110} height={28} />
              <p className="text-sm text-muted-ink mt-4 leading-relaxed">Clinic management system built for Malaysian GP practices.</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink mt-3">by SCALE X AGENCY</p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] border-b border-rule pb-2 mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#workflow" className="hover:text-foreground transition-colors">How It Works</a></li>
                <li><a href="#why" className="hover:text-foreground transition-colors">Why ScaleGP</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] border-b border-rule pb-2 mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                <li><a href="#" className="hover:text-foreground transition-colors">About SCALE X</a></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] border-b border-rule pb-2 mb-4">Legal</h4>
              <ul className="space-y-2.5 text-sm text-muted-ink">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="https://www.pdp.gov.my" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">PDPA Malaysia</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-rule flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="font-mono text-[11px] text-muted-ink">&copy; 2026 ScaleGP by SCALE X AGENCY. All rights reserved.</div>
            <a
              href="https://wa.me/60184004086"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted-ink hover:text-foreground transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d={whatsAppPath} />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button — a recognised affordance, hard shadow only */}
      <a
        href="https://wa.me/60184004086?text=Hi%2C%20I%27m%20interested%20in%20ScaleGP%20for%20my%20clinic."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1da851] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors"
        style={{ boxShadow: "0 2px 0 rgba(22,34,62,0.2)" }}
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d={whatsAppPath} />
        </svg>
      </a>
    </div>
  );
}
