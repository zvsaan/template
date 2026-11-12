export type ProjectStatus = "Active" | "Pending" | "Cancel";

export interface Project {
  id: number;
  name: string;
  role: string;
  image: string;
  project: string;
  category: string;
  status: ProjectStatus;
  budget: number;
  deadline: string; // YYYY-MM-DD
}

export const projectStatuses: ProjectStatus[] = ["Active", "Pending", "Cancel"];

export const projectCategories = [
  "Website",
  "Mobile App",
  "Branding",
  "Marketing",
  "Dashboard",
  "E-commerce",
];

const people = [
  ["Lindsey Curtis", "Web Designer"],
  ["Kaiya George", "Project Manager"],
  ["Zain Geidt", "Content Writer"],
  ["Abram Schleifer", "Digital Marketer"],
  ["Carla George", "Front-end Developer"],
  ["Emery Dokidis", "UI Designer"],
  ["Jocelyn Kenter", "Back-end Developer"],
  ["Ahmad Rosser", "Product Owner"],
] as const;

const projectNames = [
  "Agency Website",
  "Technology Blog",
  "Fintech App",
  "Social Campaign",
  "Brand Refresh",
  "Analytics Suite",
  "Online Store",
  "Booking Platform",
  "Landing Page",
  "Loyalty Program",
  "CRM Portal",
  "Fitness Tracker",
];

// Data demo deterministik, supaya render server & client selalu sama.
export const projects: Project[] = Array.from({ length: 28 }, (_, i) => {
  const [name, role] = people[i % people.length];
  const month = String((i % 12) + 1).padStart(2, "0");
  const day = String(((i * 7) % 27) + 1).padStart(2, "0");
  return {
    id: i + 1,
    name,
    role,
    image: `/images/user/user-${17 + (i % 17)}.jpg`,
    project:
      projectNames[(i * 5 + Math.floor(i / 12) * 3) % projectNames.length],
    category: projectCategories[(i * 5 + 2) % projectCategories.length],
    status: projectStatuses[(i * 5) % 3 === 2 ? 2 : (i * 5) % 3],
    budget: 1200 + ((i * 3779) % 24000),
    deadline: `2026-${month}-${day}`,
  };
});
