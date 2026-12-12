export type Project = {
  slug: string;
  codename: string;
  title: string;
  branch: "Army" | "Navy" | "Air Force" | "Joint";
  status: "Active" | "Standby" | "Completed";
  summary: string;
};

export const projects: Project[] = [
  {
    slug: "iron-shield",
    codename: "IRON SHIELD",
    title: "Base Access Control System",
    branch: "Army",
    status: "Active",
    summary: "Logs who enters and leaves the camp using ID checks at each gate.",
  },
  {
    slug: "sea-lantern",
    codename: "SEA LANTERN",
    title: "Vessel Maintenance Tracker",
    branch: "Navy",
    status: "Active",
    summary: "Schedules repairs and inspections so ships stay ready to sail.",
  },
  {
    slug: "sky-ledger",
    codename: "SKY LEDGER",
    title: "Flight Hours Logbook",
    branch: "Air Force",
    status: "Completed",
    summary: "Records pilot flight hours and flags crews that are due for rest.",
  },
  {
    slug: "supply-line",
    codename: "SUPPLY LINE",
    title: "Logistics Inventory Dashboard",
    branch: "Joint",
    status: "Standby",
    summary: "Counts rations, fuel and equipment across supply depots.",
  },
  {
    slug: "field-medic",
    codename: "FIELD MEDIC",
    title: "Aid Station Stock Checker",
    branch: "Army",
    status: "Standby",
    summary: "Warns the aid station when first aid supplies are running low.",
  },
];
