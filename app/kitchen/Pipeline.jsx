"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Avatar, getInitials } from "./_markas/Avatar";
import { Button } from "./_markas/Button";
import { Drawer } from "./_markas/Drawer";
import { DropdownMenu } from "./_markas/DropdownMenu";
import { Input } from "./_markas/Input";
import { Toaster, toast } from "./_markas/Toast";

// Adapted from Markas UI Pipeline. See _markas/LICENSE.

// prettier-ignore
const icons = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  board: "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2",
  chat: "M7.9 20A9 9 0 1 0 4 16.1L2 22z",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  plus: "M12 5v14M5 12h14",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3",
  filter: "M3 6h18M7 12h10M10 18h4",
  flame: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.2.3 1.6 1.3 2.7 2.5 2.7",
  arrow: "M7 17 17 7M7 7h10v10",
  video: "M15 10l5-3v10l-5-3M4 6h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2",
  mic: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3M19 10v2a7 7 0 0 1-14 0v-2M12 19v3",
  speaker: "M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",
  end: "M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 4.2 2 2 0 0 1 5.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.4 2.1L9.1 9.9M22 2 2 22",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M22 6l-10 7L2 6",
  check: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8.5 12l2.5 2.5 4.5-5",
  clock: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20",
  menu: "M4 6h16M4 12h16M4 18h16",
  send: "m22 2-7 20-4-9-9-4zM22 2 11 13",
  next: "m9 18 6-6-6-6"
};
// prettier-ignore
const pages = {
  workspace: {
    label: "Workspace",
    title: "Workspace",
    icon: "grid"
  },
  leads: {
    label: "Leads",
    title: "Leads",
    icon: "users"
  },
  pipeline: {
    label: "Pipeline",
    title: "Pipeline",
    icon: "board"
  },
  calendar: {
    label: "Calendar",
    title: "Calendar",
    icon: "calendar"
  },
  messages: {
    label: "Messages",
    title: "Messages",
    icon: "chat"
  }
};
const pageIds = Object.keys(pages);
const DEFAULT_PAGE = "workspace";
const TITLE_ID = "pipeline-page-title";
const LEAD_DRAWER = "pipeline-lead-drawer";
const TASK_DRAWER = "pipeline-task-drawer";
const TASK_FORM = "pipeline-task-form";
const CALL_TITLE = "pipeline-call-title";
const DEMO_DAY = "2026-11-09";
const LEAD_PREVIEW = 3;

/* Jadwal hari ini: jendela 12:00 sampai 18:00. */
const DAY_START = 12;
const DAY_HOURS = 6;
const hourMarks = ["12 pm", "1 pm", "2 pm", "3 pm", "4 pm", "5 pm"];
const NOW = 13 + 20 / 60;
// prettier-ignore
const meetings = [{
  id: "m1",
  start: 12,
  title: "Discovery Call",
  time: "12:00 pm",
  who: "Rina Wijaya"
}, {
  id: "m2",
  start: 14,
  title: "Video Call",
  time: "2:00 pm",
  who: "Bagus Hartono"
}, {
  id: "m3",
  start: 15,
  title: "Contract Review",
  time: "3:00 pm",
  who: "Sinta Maharani"
}, {
  id: "m4",
  start: 16,
  title: "Payment Terms",
  time: "4:00 pm",
  who: "Yudi Pranoto"
}, {
  id: "m5",
  start: 17,
  title: "Demo Recap",
  time: "5:00 pm",
  who: "Wulan Sari"
}];
const MEETING_SPAN = 0.75;
const at = (hour) => `${((hour - DAY_START) / DAY_HOURS) * 100}%`;

/* Leads */
// prettier-ignore
const interests = {
  hot: {
    label: "Hot Client",
    dot: "bg-(--tpl-hot)"
  },
  great: {
    label: "Great interest",
    dot: "bg-(--tpl-great)"
  },
  medium: {
    label: "Medium",
    dot: "bg-(--tpl-medium)"
  },
  low: {
    label: "Low",
    dot: "bg-(--tpl-low)"
  },
  none: {
    label: "Non interest",
    dot: "bg-(--tpl-none)"
  }
};
const interestIds = Object.keys(interests);
// prettier-ignore
const leads = [{
  id: "l1",
  name: "Bagus Hartono",
  role: "Head of Sales",
  company: "Sinar Retail",
  source: "Website",
  interest: "hot",
  value: 85000000,
  email: "bagus@sinarretail.id",
  phone: "+62 812 3301 4410"
}, {
  id: "l2",
  name: "Rina Wijaya",
  role: "Operations Lead",
  company: "Kopi Lereng",
  source: "Referral",
  interest: "great",
  value: 45000000,
  email: "rina@kopilereng.id",
  phone: "+62 813 2290 1175"
}, {
  id: "l3",
  name: "Dodi Saputra",
  role: "Founder",
  company: "Rumah Tenun",
  source: "Event",
  interest: "medium",
  value: 18500000,
  email: "dodi@rumahtenun.id",
  phone: "+62 811 4502 8830"
}, {
  id: "l4",
  name: "Sinta Maharani",
  role: "Marketing Manager",
  company: "Arunika Travel",
  source: "Social",
  interest: "hot",
  value: 120000000,
  email: "sinta@arunika.id",
  phone: "+62 812 7781 0042"
}, {
  id: "l5",
  name: "Yudi Pranoto",
  role: "Finance Director",
  company: "Baja Mulia",
  source: "Cold email",
  interest: "low",
  value: 32000000,
  email: "yudi@bajamulia.id",
  phone: "+62 815 6610 2297"
}, {
  id: "l6",
  name: "Wulan Sari",
  role: "Product Owner",
  company: "Lumbung Data",
  source: "Website",
  interest: "great",
  value: 64000000,
  email: "wulan@lumbungdata.id",
  phone: "+62 817 1203 5546"
}, {
  id: "l7",
  name: "Hendra Gunawan",
  role: "Procurement",
  company: "Kertas Nusa",
  source: "Referral",
  interest: "none",
  value: 12000000,
  email: "hendra@kertasnusa.id",
  phone: "+62 819 8830 1204"
}, {
  id: "l8",
  name: "Maya Puspita",
  role: "Chief Executive",
  company: "Studio Rupa",
  source: "Event",
  interest: "medium",
  value: 27500000,
  email: "maya@studiorupa.id",
  phone: "+62 812 0045 7718"
}];
const leadFilters = ["all", ...interestIds];
const filterLabel = (id) => (id === "all" ? "All" : interests[id].label);

/* Tugas hari ini */
// prettier-ignore
const sampleTasks = [{
  id: "t1",
  lead: "l1",
  meeting: "m2",
  title: "Video Call",
  app: "video",
  date: "Mon, 9 Nov",
  time: "2:00 pm - 2:45 pm",
  amount: 0,
  status: "Call scheduled",
  tags: ["hot", "today"]
}, {
  id: "t2",
  lead: "l2",
  meeting: "m1",
  title: "Send Proposal",
  app: "file",
  date: "Mon, 9 Nov",
  time: "Before 5:00 pm",
  amount: 45000000,
  status: "Waiting Proposal",
  tags: ["today"]
}, {
  id: "t3",
  lead: "l4",
  meeting: "m3",
  title: "Contract Review",
  app: "file",
  date: "Tue, 10 Nov",
  time: "10:00 am",
  amount: 120000000,
  status: "In progress",
  tags: ["hot"]
}, {
  id: "t4",
  lead: "l5",
  meeting: "m4",
  title: "Follow-up Email",
  app: "mail",
  date: "Fri, 6 Nov",
  time: "9:00 am",
  amount: 0,
  status: "Not started",
  tags: ["overdue"]
}, {
  id: "t5",
  lead: "l6",
  meeting: "m5",
  title: "Demo Recap",
  app: "check",
  date: "Mon, 9 Nov",
  time: "11:00 am",
  amount: 0,
  status: "Done",
  tags: []
}];
// prettier-ignore
const taskFilters = [{
  id: "all",
  label: "All"
}, {
  id: "hot",
  label: "Hot"
}, {
  id: "today",
  label: "Due Today"
}, {
  id: "overdue",
  label: "Overdue"
}, {
  id: "done",
  label: "Completed"
}];
const statuses = [
  "Call scheduled",
  "Waiting Proposal",
  "In progress",
  "Not started",
  "Done",
];
const statusMenu = statuses.map((label) => ({
  label,
  value: label,
}));

// prettier-ignore
const summary = [{
  time: "00:00",
  text: "Intro and the tools Sinar Retail uses today"
}, {
  time: "06:40",
  text: "Follow-ups are slow across their three branches"
}, {
  time: "14:15",
  text: "Pricing for 40 seats on the annual plan"
}];
// prettier-ignore
const documents = [{
  name: "Proposal.pdf",
  size: "2,4 MB"
}, {
  name: "Pricing.xlsx",
  size: "860 KB"
}];

/* Pipeline board */
const stages = ["Qualified", "Proposal", "Negotiation", "Won"];
// prettier-ignore
const sampleStages = { l1: "Negotiation", l2: "Proposal", l4: "Negotiation", l6: "Won" };
const dealList = leads.map(({ id, company, name: who, value }) => ({
  id,
  company,
  who,
  value,
  stage: sampleStages[id] ?? "Qualified",
}));
/* Calendar */
// prettier-ignore
const week = [{
  day: "9",
  label: "Mon",
  items: meetings.map(({
    time,
    title,
    who
  }) => ({
    time,
    title,
    who
  }))
}, {
  day: "10",
  label: "Tue",
  items: [{
    time: "10:00 am",
    title: "Contract Review",
    who: "Sinta Maharani"
  }, {
    time: "1:30 pm",
    title: "Pipeline Sync",
    who: "Dodi Saputra"
  }]
}, {
  day: "11",
  label: "Wed",
  items: []
}, {
  day: "12",
  label: "Thu",
  items: [{
    time: "9:30 am",
    title: "Onboarding Kickoff",
    who: "Wulan Sari"
  }]
}, {
  day: "13",
  label: "Fri",
  items: [{
    time: "3:00 pm",
    title: "Quarterly Review",
    who: "Maya Puspita"
  }]
}];

/* Messages */
// prettier-ignore
const threadList = [{
  id: "c1",
  who: "Bagus Hartono",
  messages: [{
    mine: false,
    text: "Can we move the call to 2 pm? Our branch heads want to join.",
    time: "9:12 am"
  }, {
    mine: true,
    text: "Sure, 2 pm works. I will send the new invite.",
    time: "9:20 am"
  }]
}, {
  id: "c2",
  who: "Rina Wijaya",
  messages: [{
    mine: false,
    text: "Looking forward to the proposal. Please include the training cost.",
    time: "Yesterday"
  }]
}, {
  id: "c3",
  who: "Sinta Maharani",
  messages: [{
    mine: true,
    text: "The contract draft is ready for your legal team.",
    time: "Fri"
  }, {
    mine: false,
    text: "Thanks, we will review it on Tuesday.",
    time: "Fri"
  }]
}];
/* Gaya */
// Palet lokal referensi, nilai terang dan gelap. Hex hanya di sini.
const palette =
  "[--tpl-bg:#eceef0] [--tpl-night:#121412] [--tpl-on-night:#f4f5f2] [--tpl-night-muted:#a8aea8] [--tpl-night-line:#2d322d] [--tpl-night-soft:#1f231f] [--tpl-lime:#d7f36c] [--tpl-lime-ink:#1b2208] [--tpl-lime-muted:#3d4a14] [--tpl-white:#ffffff] [--tpl-rose:#fde2e2] [--tpl-rose-ink:#8a1c1c] [--tpl-hot:#ef4444] [--tpl-great:#16a34a] [--tpl-medium:#f59e0b] [--tpl-low:#3b82f6] [--tpl-none:#a1a1aa] [--tpl-portrait-a:#d9e4ff] [--tpl-portrait-b:#f6dccb] [--tpl-av1:#c7dafd] [--tpl-av2:#fbd0da] [--tpl-av3:#fde68a] [--tpl-av4:#bfecd6] [--tpl-av5:#ddd3fb] [--tpl-av-ink:#1f2937] [--tpl-shadow:0_16px_40px_-24px_#0f172a40] dark:[--tpl-bg:#0b0d0b] dark:[--tpl-night:#000000] dark:[--tpl-night-line:#2a2f2a] dark:[--tpl-night-soft:#171a17] dark:[--tpl-lime:#c9e862] dark:[--tpl-rose:#3b1717] dark:[--tpl-rose-ink:#fecaca] dark:[--tpl-portrait-a:#28344f] dark:[--tpl-portrait-b:#4a3426] dark:[--tpl-shadow:0_16px_40px_-24px_#00000099]";
const shell = `pipeline-theme ${palette} min-h-dvh bg-(--tpl-bg) text-ink`;
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const roundButton = `relative inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-150 hover:bg-subtle ${focusRing}`;
const railBase = `inline-flex size-12 items-center justify-center rounded-full transition-colors duration-150 ${focusRing}`;
const railActive = "bg-primary text-on-primary";
const railIdle = "bg-surface text-muted hover:text-ink";
const menuItem = `flex h-11 w-full items-center gap-3 rounded-full px-4 text-left text-sm font-medium transition-colors duration-150 ${focusRing}`;
const menuIdle = "text-ink hover:bg-subtle";
const chip = `inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${focusRing}`;
const chipOn = "bg-surface text-ink shadow-(--tpl-shadow)";
const chipOff = "text-muted ring-1 ring-line ring-inset hover:text-ink";
const face =
  "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-(--tpl-av-ink) select-none";
const faceTones = [
  "bg-(--tpl-av1)",
  "bg-(--tpl-av2)",
  "bg-(--tpl-av3)",
  "bg-(--tpl-av4)",
  "bg-(--tpl-av5)",
];
const card = "relative flex flex-col rounded-[28px] p-5";
// Potongan sudut kanan atas: soket berwarna latar dengan dua lengkung cekung, tombol ↗ duduk di dalamnya.
const socket =
  "absolute top-0 right-0 z-10 flex size-[58px] items-start justify-end rounded-bl-[26px] bg-(--tpl-bg) before:absolute before:top-0 before:right-full before:size-6 before:bg-[radial-gradient(circle_at_0_100%,transparent_24px,var(--tpl-bg)_24.5px)] after:absolute after:top-full after:right-0 after:size-6 after:bg-[radial-gradient(circle_at_0_100%,transparent_24px,var(--tpl-bg)_24.5px)]";
const cornerButton = `inline-flex size-12 items-center justify-center rounded-full bg-surface text-ink shadow-(--tpl-shadow) transition-colors duration-150 hover:bg-subtle ${focusRing}`;
const selectable =
  "block max-w-full truncate text-left after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary";
const sourceChip =
  "inline-flex h-7 items-center rounded-full bg-subtle px-3 text-xs font-medium";
const darkButton = `inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-(--tpl-night) text-(--tpl-on-night) transition-opacity duration-150 hover:opacity-85 ${focusRing}`;
const callControl = `inline-flex size-11 items-center justify-center rounded-full transition-colors duration-150 ${focusRing}`;
const controlOn = "bg-subtle text-ink hover:bg-line";
const controlOff = "bg-(--tpl-night) text-(--tpl-on-night)";
const statusTrigger =
  "[&>button]:h-9 [&>button]:rounded-full [&>button]:border-0 [&>button]:px-3.5";
// prettier-ignore
const taskTones = {
  lime: {
    card: "bg-(--tpl-lime) text-(--tpl-lime-ink)",
    sub: "text-(--tpl-lime-muted)",
    soft: "bg-(--tpl-white) text-(--tpl-lime-ink)",
    menu: "[&>button]:bg-(--tpl-white) [&>button]:text-(--tpl-lime-ink)"
  },
  plain: {
    card: "bg-surface text-ink",
    sub: "text-muted",
    soft: "bg-subtle text-ink",
    menu: "[&>button]:bg-subtle [&>button]:text-ink"
  }
};
const panel = "rounded-[28px] bg-surface p-5";
const pillButton = `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium whitespace-nowrap text-on-primary transition-colors duration-150 hover:bg-primary-strong ${focusRing}`;
const slotBase = `absolute top-0 flex h-8 items-center gap-1.5 rounded-full bg-(--tpl-lime) pr-2.5 pl-1 text-[11px] font-semibold whitespace-nowrap text-(--tpl-lime-ink) transition-shadow duration-150 ${focusRing}`;
const slotOn =
  "ring-2 ring-(--tpl-on-night) ring-offset-2 ring-offset-(--tpl-night)";
const h2 = "text-2xl font-semibold tracking-tight text-balance";
const cx = (...c) => c.filter(Boolean).join(" ");
const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("en-ID");
const percent = new Intl.NumberFormat("en-ID", { style: "percent" });
const shortDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
});
const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const clock = new Intl.DateTimeFormat("en", {
  hour: "numeric",
  minute: "2-digit",
});
const rupiah = (value) => currency.format(value);
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
/** Warna avatar inisial yang selalu sama untuk nama yang sama. */
const faceTone = (name) =>
  faceTones[
    [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) %
      faceTones.length
  ];
const leadById = (id) => leads.find((item) => item.id === id);
const matchesLead = (lead, filter) =>
  filter === "all" || lead.interest === filter;
const matchesTask = (task, filter) => {
  if (filter === "all") return true;
  if (filter === "done") return task.status === "Done";
  if (!task.dueAt) return task.tags.includes(filter);
  const due = new Date(task.dueAt);
  const now = new Date();
  if (filter === "today") return due.toDateString() === now.toDateString();
  if (filter === "overdue") return due < now && task.status !== "Done";
  return leadById(task.lead).interest === "hot";
};
const notify = (title, description = "") =>
  toast({
    title,
    description,
  });

/** Halaman aktif disimpan di hash URL supaya bisa dibagikan dan tombol Back bekerja. */
function readHash() {
  const id = window.location.hash.slice(1);
  return Object.hasOwn(pages, id) ? id : DEFAULT_PAGE;
}
function subscribeHash(onChange) {
  const handle = () => {
    onChange();
    document.getElementById(TITLE_ID)?.focus();
  };
  window.addEventListener("hashchange", handle);
  return () => window.removeEventListener("hashchange", handle);
}
function openDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog instanceof HTMLDialogElement) dialog.showModal();
}

function closeDialog(id) {
  document.getElementById(id)?.close();
}

function focusCallPanel() {
  requestAnimationFrame(() => document.getElementById(CALL_TITLE)?.focus());
}
function Icon({ name, className = "size-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}
function Face({ name, className }) {
  return (
    <span aria-hidden="true" className={cx(face, faceTone(name), className)}>
      {getInitials(name)}
    </span>
  );
}
function Corner({ label, onClick }) {
  return (
    <span className={socket}>
      <button
        type="button"
        aria-label={label}
        className={cornerButton}
        onClick={onClick}
      >
        <Icon name="arrow" />
      </button>
    </span>
  );
}
function Chips({ label, items, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          className={cx(chip, value === item.id ? chipOn : chipOff)}
          onClick={() => onChange(item.id)}
        >
          {item.id === "hot" && (
            <Icon name="flame" className="size-4 text-(--tpl-hot)" />
          )}
          {item.label}
        </button>
      ))}
    </div>
  );
}
function LeadCard({ lead, onOpen }) {
  return (
    <li data-lead={lead.id} className={cx(card, "min-h-48 bg-surface")}>
      <div className="flex items-center gap-3 pr-14">
        <Face name={lead.name} className="size-12 text-sm" />
        <div className="min-w-0">
          <h3 className="truncate text-xl font-semibold tracking-tight">
            <button type="button" className={selectable} onClick={onOpen}>
              {lead.name}
            </button>
          </h3>
          <p className="text-sm text-muted">
            {`${lead.role} @ ${lead.company}`}
          </p>
        </div>
      </div>
      <Corner label={`Open ${lead.name}`} onClick={onOpen} />
      <dl className="mt-auto grid grid-cols-2 gap-3 pt-6">
        <div>
          <dt className="text-xs text-muted">Source</dt>
          <dd className="mt-1.5">
            <span className={sourceChip}>{lead.source}</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Interest</dt>
          <dd className="mt-1.5 flex h-7 items-center gap-2 text-sm font-medium">
            <span
              aria-hidden="true"
              className={cx(
                "size-2 rounded-full",
                interests[lead.interest].dot,
              )}
            />
            {interests[lead.interest].label}
          </dd>
        </div>
      </dl>
    </li>
  );
}
function LeadGrid({ items, onOpen }) {
  if (items.length === 0)
    return <p className="text-sm text-muted">No leads match this filter.</p>;
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4">
      {items.map((lead) => (
        <LeadCard key={lead.id} lead={lead} onOpen={() => onOpen(lead.id)} />
      ))}
    </ul>
  );
}
function TaskCard({
  task,
  status,
  tone,
  calling,
  onStatus,
  onOpen,
  onFollowUp,
  onVideo,
  onMessage,
}) {
  const lead = leadById(task.lead);
  const style = taskTones[tone];
  return (
    <li data-task={task.id} className={cx(card, "min-h-64", style.card)}>
      <div className="flex items-center gap-3 pr-24">
        <Face name={lead.name} className="size-11 text-sm" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{lead.name}</p>
          <p className={cx("truncate text-xs", style.sub)}>{lead.role}</p>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Schedule a follow-up with ${lead.name}`}
        className={cx(
          "absolute top-1 right-[66px] inline-flex size-10 items-center justify-center rounded-full hover:brightness-90",
          style.soft,
          focusRing,
        )}
        onClick={onFollowUp}
      >
        <Icon name="bell" className="size-4" />
      </button>
      <Corner label={`Open ${task.title}`} onClick={onOpen} />
      <span
        aria-hidden="true"
        className={cx(
          "mt-5 inline-flex size-11 items-center justify-center rounded-2xl",
          style.soft,
        )}
      >
        <Icon name={task.app} />
      </span>
      <h3 className="mt-3 wrap-anywhere text-2xl font-semibold tracking-tight">
        {task.title}
      </h3>
      <p
        className={cx(
          "mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm",
          style.sub,
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          <Icon name="calendar" className="size-4" />
          {task.date}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="clock" className="size-4" />
          {task.time}
        </span>
      </p>
      {task.amount > 0 && (
        <p className="mt-2 text-lg font-semibold tabular-nums">
          {rupiah(task.amount)}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <DropdownMenu
          items={statusMenu}
          className={cx(statusTrigger, style.menu)}
          onSelect={onStatus}
          trigger={
            <>
              <span className="sr-only">{`${task.title} status: `}</span>
              <span data-status>{status}</span>
            </>
          }
        />
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Message ${lead.name}`}
            className={darkButton}
            onClick={onMessage}
          >
            <Icon name="chat" className="size-4" />
          </button>
          <button
            type="button"
            aria-label={`Video call with ${lead.name}`}
            aria-pressed={calling}
            className={darkButton}
            onClick={onVideo}
          >
            <Icon name="video" className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
function CallCard({ meeting, onEnd }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const timer = setInterval(
      () => setElapsed(Math.floor((Date.now() - started) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  const duration = [Math.floor(elapsed / 60), elapsed % 60]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
  const [controls, setControls] = useState({
    camera: true,
    mic: true,
    speaker: true,
  });
  const items = [
    {
      key: "camera",
      label: "Camera",
      icon: "video",
    },
    {
      key: "mic",
      label: "Microphone",
      icon: "mic",
    },
    {
      key: "speaker",
      label: "Speaker",
      icon: "speaker",
    },
  ];
  return (
    <section
      aria-labelledby={CALL_TITLE}
      data-call
      className="rounded-[28px] bg-surface p-3 shadow-(--tpl-shadow)"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-linear-160 from-(--tpl-portrait-a) to-(--tpl-portrait-b)">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 h-[34%] w-[62%] -translate-x-1/2 rounded-t-full bg-(--tpl-white)/45"
        />
        <Face
          name={meeting.who}
          className="absolute top-[22%] left-1/2 size-24 -translate-x-1/2 text-2xl ring-4 ring-(--tpl-white)/60"
        />
        <span className="absolute top-3 left-3 inline-flex h-7 items-center gap-1.5 rounded-full bg-(--tpl-night) px-2.5 text-xs font-medium text-(--tpl-on-night) tabular-nums">
          <span aria-hidden="true" className="size-2 rounded-full bg-danger" />
          Demo Call · {duration}
        </span>
        <span className="absolute top-3 right-3 inline-flex size-14 items-center justify-center rounded-2xl bg-(--tpl-night)">
          <Face name="Ahmad Fauzi" className="size-8 text-[11px]" />
        </span>
        <span className="absolute bottom-3 left-3 inline-flex h-7 items-center rounded-full bg-surface px-3 text-xs font-semibold">
          {meeting.who}
        </span>
      </div>
      <div className="px-2 pt-3">
        <h2 id={CALL_TITLE} tabIndex={-1} className="scroll-mt-4 font-semibold">
          {meeting.title}
        </h2>
        <p className="text-xs text-muted">{`${meeting.time} with ${meeting.who}`}</p>
      </div>
      <div className="flex items-center justify-center gap-2 pt-3 pb-1">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-label={item.label}
            aria-pressed={controls[item.key]}
            className={cx(
              callControl,
              controls[item.key] ? controlOn : controlOff,
            )}
            onClick={() =>
              setControls({
                ...controls,
                [item.key]: !controls[item.key],
              })
            }
          >
            <Icon name={item.icon} className="size-5" />
          </button>
        ))}
        <button
          type="button"
          aria-label="End call"
          className={`inline-flex h-11 w-16 items-center justify-center rounded-full bg-danger text-(--tpl-white) transition-opacity duration-150 hover:opacity-90 dark:text-(--tpl-night) ${focusRing}`}
          onClick={onEnd}
        >
          <Icon name="end" className="size-5" />
        </button>
      </div>
    </section>
  );
}
function SummaryCard() {
  return (
    <section
      aria-labelledby="pipeline-summary-title"
      className="rounded-[28px] bg-(--tpl-night) p-5 text-(--tpl-on-night) dark:ring-1 dark:ring-line"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="pipeline-summary-title" className="text-lg font-semibold">
            Summary
          </h2>
          <p className="text-xs text-(--tpl-night-muted)">
            Last call with Bagus Hartono
          </p>
        </div>
      </div>
      <ol className="mt-4 grid gap-3">
        {summary.map((item) => (
          <li key={item.time} className="grid grid-cols-[44px_1fr] gap-3">
            <span className="pt-0.5 text-xs text-(--tpl-night-muted) tabular-nums">
              {item.time}
            </span>
            <p className="border-l border-(--tpl-night-line) pl-3 text-sm">
              {item.text}
            </p>
          </li>
        ))}
      </ol>
      <h3 className="mt-5 text-sm font-semibold">Documents</h3>
      <ul className="mt-2 grid grid-cols-2 gap-3">
        {documents.map((doc) => (
          <li key={doc.name} className="rounded-2xl bg-(--tpl-night-soft) p-3">
            <span
              aria-hidden="true"
              className="grid h-16 content-start gap-1.5 rounded-xl bg-(--tpl-night-line) p-2.5"
            >
              <span className="h-1.5 w-3/4 rounded-full bg-(--tpl-night-muted)" />
              <span className="h-1.5 w-full rounded-full bg-(--tpl-night-soft)" />
              <span className="h-1.5 w-2/3 rounded-full bg-(--tpl-night-soft)" />
            </span>
            <p className="mt-2 truncate text-xs font-medium">{doc.name}</p>
            <p className="text-xs text-(--tpl-night-muted)">{doc.size}</p>
          </li>
        ))}
      </ul>
      <h3 className="mt-5 text-sm font-semibold">Goal</h3>
      <p className="mt-1 text-sm text-(--tpl-night-muted)">
        Close the 40 seat annual plan before 30 Nov, starting with a pilot in
        the Bandung branch.
      </p>
    </section>
  );
}
function WorkspacePage({
  meeting,
  callOpen,
  openLead,
  openTask,
  selectCall,
  setCallOpen,
  openThread,
  tasks,
  updateTask,
}) {
  const [leadFilter, setLeadFilter] = useState("all");
  const [taskFilter, setTaskFilter] = useState("all");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [byInterest, setByInterest] = useState(false);
  const needle = query.trim().toLowerCase();
  const shownLeads = leads
    .filter(
      (lead) =>
        matchesLead(lead, leadFilter) &&
        lead.name.toLowerCase().includes(needle),
    )
    .sort((a, b) =>
      byInterest
        ? interestIds.indexOf(a.interest) - interestIds.indexOf(b.interest)
        : 0,
    )
    .slice(0, LEAD_PREVIEW);
  const shownTasks = tasks.filter((task) => matchesTask(task, taskFilter));
  const changeStatus = (task, value) => {
    updateTask(task.id, value);
    toast({
      title: "Status updated",
      description: `${task.title}: ${value}`,
      variant: "success",
    });
  };
  const toggleCall = (task) => {
    const next = meetings.find((item) => item.id === task.meeting);
    const same =
      callOpen && (meeting.id === task.id || meeting.id === task.meeting);
    selectCall({
      id: task.id,
      title: task.app === "video" ? task.title : "Follow-Up Call",
      time: next?.time ?? task.time,
      who: leadById(task.lead).name,
    });
    setCallOpen(!same);
    focusCallPanel();
  };
  return (
    <div className="grid min-w-0 grid-cols-1 content-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid min-w-0 grid-cols-1 content-start gap-8">
        <section
          aria-labelledby="pipeline-leads-title"
          className="grid grid-cols-1 gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="pipeline-leads-title" className={h2}>
              New Leads{" "}
              <span className="ml-1 text-muted underline decoration-2 underline-offset-[6px]">
                {leads.length}
              </span>
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Search leads"
                aria-expanded={searching}
                className={roundButton}
                onClick={() => setSearching(!searching)}
              >
                <Icon name="search" />
              </button>
              <button
                type="button"
                aria-label="Sort by interest"
                aria-pressed={byInterest}
                className={cx(
                  roundButton,
                  byInterest && "bg-primary text-on-primary hover:bg-primary",
                )}
                onClick={() => setByInterest(!byInterest)}
              >
                <Icon name="filter" />
              </button>
            </div>
          </div>
          {searching && (
            <Input
              label="Search by Name"
              name="workspace-search"
              autoComplete="off"
              type="search"
              className="max-w-sm"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          )}
          <Chips
            label="Filter leads by interest"
            items={leadFilters.map((id) => ({
              id,
              label: filterLabel(id),
            }))}
            value={leadFilter}
            onChange={(id) => setLeadFilter(id)}
          />
          <LeadGrid items={shownLeads} onOpen={openLead} />
        </section>

        <section
          aria-labelledby="pipeline-tasks-title"
          className="grid grid-cols-1 gap-4"
        >
          <h2 id="pipeline-tasks-title" className={h2}>
            Follow-Ups{" "}
            <span className="ml-1 text-muted underline decoration-2 underline-offset-[6px]">
              {number.format(tasks.length)}
            </span>
          </h2>
          <Chips
            label="Filter tasks"
            items={taskFilters}
            value={taskFilter}
            onChange={setTaskFilter}
          />
          {shownTasks.length === 0 ? (
            <p className="text-sm text-muted">No tasks in this view.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {shownTasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  status={task.status}
                  tone={index === 0 ? "lime" : "plain"}
                  calling={
                    callOpen &&
                    (meeting.id === task.id || meeting.id === task.meeting)
                  }
                  onStatus={(value) => changeStatus(task, value)}
                  onOpen={() => openLead(task.lead)}
                  onFollowUp={() => openTask(task.lead)}
                  onVideo={() => toggleCall(task)}
                  onMessage={() => openThread(task.lead)}
                />
              ))}
            </ul>
          )}
        </section>
      </div>

      <aside
        aria-label="Call and summary"
        className="grid content-start gap-4 xl:sticky xl:top-6"
      >
        {callOpen ? (
          <CallCard
            key={meeting.id}
            meeting={meeting}
            onEnd={() => {
              setCallOpen(false);
              focusCallPanel();
              notify("Call ended", `${meeting.title} with ${meeting.who}`);
            }}
          />
        ) : (
          <section
            aria-labelledby={CALL_TITLE}
            data-call-closed
            className={panel}
          >
            <h2
              id={CALL_TITLE}
              tabIndex={-1}
              className="scroll-mt-4 font-semibold"
            >
              No active call
            </h2>
            <p className="mt-1 text-sm text-muted">
              Pick a meeting from your schedule or start a video call from a
              task.
            </p>
            <button
              type="button"
              className={cx(pillButton, "mt-4")}
              onClick={() => {
                setCallOpen(true);
                focusCallPanel();
              }}
            >
              <Icon name="video" className="size-4" />
              {`Join ${meeting.title}`}
            </button>
          </section>
        )}
        <SummaryCard />
      </aside>
    </div>
  );
}
function LeadsPage({ openLead }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = leads.filter(
    (lead) =>
      matchesLead(lead, filter) &&
      `${lead.name} ${lead.company}`.toLowerCase().includes(needle),
  );
  return (
    <section
      aria-labelledby="pipeline-all-leads"
      className="grid grid-cols-1 gap-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="pipeline-all-leads" className={h2}>
          {plural(shown.length, "lead")}
        </h2>
        <div className="w-full max-w-xs">
          <Input
            label="Search Leads"
            name="lead-search"
            autoComplete="off"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <Chips
        label="Filter leads by interest"
        items={leadFilters.map((id) => ({
          id,
          label: filterLabel(id),
        }))}
        value={filter}
        onChange={(id) => setFilter(id)}
      />
      <LeadGrid items={shown} onOpen={openLead} />
    </section>
  );
}
function PipelinePage({ deals, setDeals }) {
  const move = (deal) => {
    const next = stages[stages.indexOf(deal.stage) + 1];
    if (!next) return;
    setDeals((currentDeals) =>
      currentDeals.map((item) =>
        item.id === deal.id
          ? {
              ...item,
              stage: next,
            }
          : item,
      ),
    );
    toast({
      title: `Moved to ${next}`,
      description: deal.company,
      variant: "success",
    });
  };
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stages.map((stage) => {
        const items = deals.filter((deal) => deal.stage === stage);
        const total = items.reduce((sum, deal) => sum + deal.value, 0);
        return (
          <section
            key={stage}
            aria-label={stage}
            data-stage={stage}
            className="grid content-start gap-3 rounded-[28px] p-3 ring-1 ring-line ring-inset"
          >
            <div className="flex items-baseline justify-between gap-2 px-2 pt-1">
              <h2 className="font-semibold">{stage}</h2>
              <p className="text-xs text-muted tabular-nums">
                {`${items.length} · ${rupiah(total)}`}
              </p>
            </div>
            {items.map((deal) => (
              <article
                key={deal.id}
                data-deal={deal.id}
                className="grid gap-3 rounded-3xl bg-surface p-4"
              >
                <div className="flex items-center gap-3">
                  <Face name={deal.who} className="size-9 text-xs" />
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{deal.company}</h3>
                    <p className="truncate text-xs text-muted">{deal.who}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold tabular-nums">
                    {rupiah(deal.value)}
                  </p>
                  {stage !== "Won" && (
                    <button
                      type="button"
                      aria-label={`Move ${deal.company} to ${stages[stages.indexOf(stage) + 1]}`}
                      className={darkButton}
                      onClick={() => move(deal)}
                    >
                      <Icon name="next" className="size-4" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}
function CalendarPage({ calendarDay, setCalendarDay, tasks, openTask }) {
  const current = week.find(
    ({ day }) => calendarDay === `2026-11-${day.padStart(2, "0")}`,
  );
  const followUps = tasks
    .filter((task) => task.dueAt?.startsWith(calendarDay))
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt))
    .map((task) => ({
      id: task.id,
      title: task.title,
      time: task.time,
      who: leadById(task.lead).name,
    }));
  const agenda = [...(current?.items ?? []), ...followUps];
  return (
    <section
      aria-labelledby="pipeline-agenda-title"
      className={cx(panel, "grid gap-5")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="pipeline-agenda-title" className={h2}>
          {longDate.format(new Date(`${calendarDay}T12:00`))}
        </h2>
        <button
          type="button"
          className={pillButton}
          onClick={() => openTask("", calendarDay)}
        >
          <Icon name="plus" className="size-4" />
          Add Meeting
        </button>
      </div>
      <div
        role="group"
        aria-label="Pick a day"
        className="grid grid-cols-5 gap-2"
      >
        {week.map((item) => (
          <button
            key={item.day}
            type="button"
            aria-pressed={current === item}
            className={cx(
              "grid h-16 place-content-center rounded-2xl text-center transition-colors duration-150",
              focusRing,
              current === item
                ? railActive
                : "bg-subtle text-ink hover:bg-line",
            )}
            onClick={() =>
              setCalendarDay(`2026-11-${item.day.padStart(2, "0")}`)
            }
          >
            <span className="text-xs">{item.label}</span>
            <span className="text-lg font-semibold tabular-nums">
              {item.day}
            </span>
          </button>
        ))}
      </div>
      <div className="max-w-56">
        <Input
          label="Jump to Date"
          name="calendar-date"
          type="date"
          value={calendarDay}
          autoComplete="off"
          onChange={(event) => {
            if (
              event.target.value &&
              Number.isFinite(event.target.valueAsNumber)
            )
              setCalendarDay(event.target.value);
          }}
        />
      </div>
      {agenda.length === 0 ? (
        <p data-agenda className="text-sm text-muted">
          No meetings on this day.
        </p>
      ) : (
        <ul data-agenda className="grid gap-2">
          {agenda.map((item) => (
            <li
              key={item.id ?? `${item.time}-${item.title}`}
              className="flex items-center gap-3 rounded-2xl bg-subtle p-3"
            >
              <span className="w-20 shrink-0 text-sm font-semibold tabular-nums">
                {item.time}
              </span>
              <Face name={item.who} className="size-8 text-[11px]" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.title}</p>
                <p className="truncate text-xs text-muted">{item.who}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
function MessagesPage({ threads, setThreads, activeId, setActiveId }) {
  const [draft, setDraft] = useState("");
  const active = threads.find((item) => item.id === activeId);
  const send = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setThreads((currentThreads) =>
      currentThreads.map((item) =>
        item.id === activeId
          ? {
              ...item,
              messages: [
                ...item.messages,
                {
                  mine: true,
                  text,
                  time: "Now",
                },
              ],
            }
          : item,
      ),
    );
    setDraft("");
    notify("Demo message added", active.who);
  };
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_minmax(0,1fr)]">
      <ul
        aria-label="Conversations"
        className={cx(panel, "grid grid-cols-1 content-start gap-1 p-2")}
      >
        {threads.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={activeId === item.id}
              className={cx(
                "flex w-full items-center gap-3 rounded-3xl p-3 text-left transition-colors duration-150",
                focusRing,
                activeId === item.id ? "bg-subtle" : "hover:bg-subtle",
              )}
              onClick={() => {
                setDraft("");
                setActiveId(item.id);
              }}
            >
              <Face name={item.who} className="size-10 text-xs" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {item.who}
                </span>
                <span className="block truncate text-xs text-muted">
                  {item.messages.at(-1)?.text ?? "No messages yet"}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <section
        aria-labelledby="pipeline-thread-title"
        className={cx(panel, "grid content-start gap-4")}
      >
        <h2 id="pipeline-thread-title" className="text-lg font-semibold">
          {active.who}
        </h2>
        <ol data-thread className="grid gap-2">
          {active.messages.map((message, index) => (
            <li
              key={index}
              className={cx(
                "max-w-[80%] rounded-3xl px-4 py-2.5 text-sm",
                message.mine
                  ? "justify-self-end bg-(--tpl-night) text-(--tpl-on-night)"
                  : "justify-self-start bg-subtle",
              )}
            >
              <p className="wrap-anywhere">{message.text}</p>
              <p
                className={cx(
                  "mt-1 text-xs",
                  message.mine ? "text-(--tpl-night-muted)" : "text-muted",
                )}
              >
                {message.time}
              </p>
            </li>
          ))}
        </ol>
        <form className="flex items-end gap-2" onSubmit={send}>
          <div className="min-w-0 flex-1">
            <Input
              label="Message"
              name="message"
              autoComplete="off"
              maxLength={1000}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </div>
          <button type="submit" className={pillButton}>
            <Icon name="send" className="size-4" />
            Send
          </button>
        </form>
      </section>
    </div>
  );
}
function Schedule({ meetingId, onSelect }) {
  return (
    <section
      aria-labelledby="pipeline-schedule-title"
      className="mx-auto hidden h-16 max-w-[880px] min-w-0 flex-1 items-center gap-5 rounded-full bg-(--tpl-night) pr-4 pl-6 text-(--tpl-on-night) xl:flex dark:ring-1 dark:ring-line"
    >
      <div className="shrink-0 leading-tight">
        <p id="pipeline-schedule-title" className="text-sm font-semibold">
          Demo Schedule
        </p>
        <p className="text-xs text-(--tpl-night-muted)">Mon, 9 Nov 2026</p>
      </div>
      <div className="relative h-12 min-w-0 flex-1">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 flex text-[10px] text-(--tpl-night-muted)"
        >
          {hourMarks.map((mark) => (
            <span
              key={mark}
              className="flex-1 border-l border-(--tpl-night-line) pl-1.5"
            >
              {mark}
            </span>
          ))}
        </div>
        <ul
          aria-label="Meetings today"
          className="absolute inset-x-0 bottom-0 h-8"
        >
          {meetings.map((meeting) => (
            <li key={meeting.id}>
              <button
                type="button"
                aria-pressed={meetingId === meeting.id}
                className={cx(slotBase, meetingId === meeting.id && slotOn)}
                style={{
                  left: at(meeting.start),
                  width: `calc(${(MEETING_SPAN / DAY_HOURS) * 100}% - 4px)`,
                }}
                onClick={() => onSelect(meeting)}
              >
                <Face name={meeting.who} className="size-6 text-[9px]" />
                {meeting.time}
                <span className="sr-only">{`, ${meeting.title} with ${meeting.who}`}</span>
              </button>
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="absolute -top-1 bottom-0 w-0.5 rounded-full bg-(--tpl-lime) before:absolute before:-top-1 before:-left-[3px] before:size-2 before:rounded-full before:bg-(--tpl-lime)"
          style={{
            left: at(NOW),
          }}
        />
        <span className="sr-only">Now 1:20 pm</span>
      </div>
    </section>
  );
}
export default function Pipeline() {
  const page = useSyncExternalStore(
    subscribeHash,
    readHash,
    () => DEFAULT_PAGE,
  );
  const [leadId, setLeadId] = useState("l1");
  const [meeting, selectCall] = useState(meetings[1]);
  const [callOpen, setCallOpen] = useState(true);
  const [tasks, setTasks] = useState(sampleTasks);
  const [deals, setDeals] = useState(dealList);
  const [calendarDay, setCalendarDay] = useState(DEMO_DAY);
  const [taskDefaults, setTaskDefaults] = useState({ lead: "", date: "" });
  const [threads, setThreads] = useState(threadList);
  const [activeId, setActiveId] = useState("c1");
  const lead = leadById(leadId);
  const won = deals.filter((deal) => deal.stage === "Won").length;
  const stats = [
    { unit: "Deals", value: number.format(deals.length) },
    { unit: "Won", value: number.format(won) },
    { unit: "Win Rate", value: percent.format(won / deals.length) },
  ];
  const go = (id) => window.location.assign(`#${id}`);
  const current = (id) => (page === id ? "page" : undefined);
  const openLead = (id) => {
    setLeadId(id);
    openDialog(LEAD_DRAWER);
  };
  const pickMeeting = (nextMeeting) => {
    selectCall(nextMeeting);
    setCallOpen(true);
    if (page !== "workspace") go("workspace");
  };
  const openTask = (id = "", date = "") => {
    document.getElementById(TASK_FORM)?.reset();
    setTaskDefaults({ lead: id, date });
    openDialog(TASK_DRAWER);
  };
  const addTask = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = fields.get("title").trim();
    const contact = leadById(fields.get("lead"));
    const dueAt = fields.get("dueAt");
    const due = new Date(dueAt);
    if (!title || !contact || !Number.isFinite(due.getTime())) return;

    const task = {
      id: crypto.randomUUID(),
      lead: contact.id,
      title,
      dueAt,
      app: "video",
      date: shortDate.format(due),
      time: clock.format(due),
      status: "Call scheduled",
    };
    setTasks((currentTasks) => [task, ...currentTasks]);
    setCalendarDay(dueAt.split("T")[0]);
    closeDialog(TASK_DRAWER);
    toast({
      title: "Follow-up scheduled",
      description: `${contact.name} · ${task.date}, ${task.time}`,
      variant: "success",
    });
  };
  const updateTask = (id, status) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  };
  const openThread = (id) => {
    const who = leadById(id).name;
    const existing = threads.find((thread) => thread.who === who);
    if (!existing)
      setThreads((currentThreads) => [
        ...currentThreads,
        { id, who, messages: [] },
      ]);
    setActiveId(existing?.id ?? id);
    go("messages");
  };
  return (
    <div className={shell}>
      <a
        href="#pipeline-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("pipeline-main")?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="flex h-20 items-center gap-2 px-4 sm:gap-4 lg:px-6">
        <Drawer
          id="pipeline-navigation"
          title="Menu"
          side="left"
          trigger={
            <button
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-controls="pipeline-navigation"
              className={cx(roundButton, "lg:hidden")}
            >
              <Icon name="menu" />
            </button>
          }
        >
          <nav aria-label="Workspace" className="grid gap-1">
            {pageIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current(id)}
                className={cx(menuItem, page === id ? railActive : menuIdle)}
                onClick={() => closeDialog("pipeline-navigation")}
              >
                <Icon name={pages[id].icon} />
                {pages[id].label}
              </a>
            ))}
            <Link href="/kitchen/content" className={cx(menuItem, menuIdle)}>
              <Icon name="settings" /> Content Manager
            </Link>
          </nav>
        </Drawer>
        <div className="flex shrink-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full bg-(--tpl-night) text-(--tpl-lime) dark:ring-1 dark:ring-line"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 17V7M12 17V4M19 17v-6" />
            </svg>
          </span>
          <p className="text-lg font-bold tracking-tight">Pipeline</p>
        </div>
        <Schedule
          meetingId={callOpen ? meeting.id : undefined}
          onSelect={pickMeeting}
        />
        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <button
            type="button"
            aria-label="Notifications, 3 unread"
            className={roundButton}
            onClick={() =>
              notify("3 unread notifications", "Sinta Maharani signed the NDA")
            }
          >
            <Icon name="bell" />
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 size-2 rounded-full bg-danger ring-2 ring-surface"
            />
          </button>
          <Avatar
            name="Ahmad Fauzi"
            size="md"
            className="ring-2 ring-surface"
          />
        </div>
      </header>

      <div className="px-4 pb-10 lg:grid lg:grid-cols-[48px_minmax(0,1fr)] lg:gap-6 lg:px-6">
        <div className="hidden lg:block">
          <nav
            aria-label="Workspace"
            className="sticky top-6 flex flex-col items-center gap-2"
          >
            {pageIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-label={pages[id].label}
                title={pages[id].label}
                aria-current={current(id)}
                className={cx(railBase, page === id ? railActive : railIdle)}
              >
                <Icon name={pages[id].icon} />
              </a>
            ))}
            <span aria-hidden="true" className="my-1 h-px w-6 bg-line" />
            <Link
              href="/kitchen/content"
              aria-label="Content Manager"
              title="Content Manager"
              className={cx(railBase, railIdle)}
            >
              <Icon name="settings" />
            </Link>
          </nav>
        </div>

        <main
          id="pipeline-main"
          tabIndex={-1}
          className="grid min-w-0 grid-cols-1 content-start gap-8 scroll-mt-4"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-2">
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <p className="text-sm text-muted">
                  Pipeline Demo / {pages[page].label}
                </p>
                <h1
                  id={TITLE_ID}
                  tabIndex={-1}
                  className="mt-1 scroll-mt-4 text-balance text-[clamp(1.65rem,7vw,3.5rem)] leading-none font-extrabold tracking-[0.14em] uppercase"
                >
                  {pages[page].title}
                </h1>
              </div>
              <button
                type="button"
                className={cx(pillButton, "mb-1")}
                aria-haspopup="dialog"
                aria-controls={TASK_DRAWER}
                onClick={() => openTask()}
              >
                <Icon name="plus" className="size-4" />
                New Task
              </button>
            </div>
            <dl className="flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-8">
              {stats.map((stat) => (
                <div key={stat.unit} className="flex items-start gap-2">
                  <dt className="sr-only">{stat.unit}</dt>
                  <dd className="flex items-baseline gap-1.5">
                    <span className="text-3xl leading-none font-semibold tracking-tight tabular-nums sm:text-[44px]">
                      {stat.value}
                    </span>
                    <span className="text-base text-muted">{stat.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          {page === "workspace" && (
            <WorkspacePage
              meeting={meeting}
              callOpen={callOpen}
              openLead={openLead}
              openTask={openTask}
              selectCall={selectCall}
              setCallOpen={setCallOpen}
              openThread={openThread}
              tasks={tasks}
              updateTask={updateTask}
            />
          )}
          {page === "leads" && <LeadsPage openLead={openLead} />}
          {page === "pipeline" && (
            <PipelinePage deals={deals} setDeals={setDeals} />
          )}
          {page === "calendar" && (
            <CalendarPage
              calendarDay={calendarDay}
              setCalendarDay={setCalendarDay}
              tasks={tasks}
              openTask={openTask}
            />
          )}
          {page === "messages" && (
            <MessagesPage
              key={activeId}
              threads={threads}
              setThreads={setThreads}
              activeId={activeId}
              setActiveId={setActiveId}
            />
          )}
        </main>
      </div>

      <Drawer
        id={LEAD_DRAWER}
        title="Lead Details"
        footer={
          <>
            <Button variant="secondary" type="submit" value="close">
              Close
            </Button>
            <Button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                closeDialog(LEAD_DRAWER);
                openTask(lead.id);
              }}
            >
              Schedule Call
            </Button>
          </>
        }
      >
        <div className="grid gap-5 text-ink">
          <div className="flex items-center gap-3">
            <Face name={lead.name} className="size-14 text-base" />
            <div className="min-w-0">
              <p className="text-lg font-semibold">{lead.name}</p>
              <p className="text-sm text-muted">{`${lead.role} @ ${lead.company}`}</p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              ["Interest", interests[lead.interest].label],
              ["Source", lead.source],
              ["Deal value", rupiah(lead.value)],
              ["Phone", lead.phone],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-subtle p-3">
                <dt className="text-xs text-muted">{label}</dt>
                <dd data-field={label} className="mt-1 text-sm font-medium">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted">{`Email ${lead.email}`}</p>
        </div>
      </Drawer>
      <Drawer
        id={TASK_DRAWER}
        title="Schedule Follow-Up"
        footer={
          <Button type="submit" form={TASK_FORM}>
            Schedule Follow-Up
          </Button>
        }
      >
        <form
          id={TASK_FORM}
          key={`${taskDefaults.lead}/${taskDefaults.date}`}
          className="grid gap-4 p-0.5"
          onSubmit={addTask}
        >
          <div className="grid gap-1.5">
            <label
              htmlFor="pipeline-task-lead"
              className="font-medium text-ink"
            >
              Lead
            </label>
            <select
              id="pipeline-task-lead"
              name="lead"
              className={cx(
                "h-10 w-full rounded-md border border-line bg-surface px-3 text-ink",
                focusRing,
              )}
              defaultValue={taskDefaults.lead}
              autoComplete="off"
              required
            >
              <option value="" disabled>
                Select a lead
              </option>
              {leads.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Task Title"
            name="title"
            defaultValue="Follow-Up Call"
            autoComplete="off"
            maxLength={100}
            required
            pattern={".*\\S.*"}
            title="Enter a title with at least one non-space character"
          />
          <Input
            label="Date and Time"
            name="dueAt"
            type="datetime-local"
            defaultValue={taskDefaults.date && `${taskDefaults.date}T10:00`}
            autoComplete="off"
            required
          />
        </form>
      </Drawer>
      <Toaster />
    </div>
  );
}
