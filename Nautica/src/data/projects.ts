/** Data untuk halaman Tabel Dasar. */

export type ProjectStatus = "Aktif" | "Pending" | "Batal"

export const projectMembers: {
  name: string
  role: string
  project: string
  team: string[]
  budget: string
  status: ProjectStatus
}[] = [
  {
    name: "Lindsey Curtis",
    role: "Web Designer",
    project: "Agency Website",
    team: ["A", "B", "C"],
    budget: "Rp 3.9jt",
    status: "Aktif",
  },
  {
    name: "Kaiya George",
    role: "Project Manager",
    project: "Technology",
    team: ["D", "E"],
    budget: "Rp 24.9jt",
    status: "Pending",
  },
  {
    name: "Zain Geidt",
    role: "Content Writer",
    project: "Blog Writing",
    team: ["F"],
    budget: "Rp 12.7jt",
    status: "Aktif",
  },
  {
    name: "Abram Schleifer",
    role: "Digital Marketer",
    project: "Social Media",
    team: ["G", "H", "I", "J"],
    budget: "Rp 2.8jt",
    status: "Batal",
  },
  {
    name: "Carla George",
    role: "Front-end Developer",
    project: "Website",
    team: ["K", "L"],
    budget: "Rp 4.5jt",
    status: "Aktif",
  },
]

export const projectInvoices = [
  {
    no: "#INV-0031",
    customer: "PT Maju Jaya",
    date: "12 Sep 2026",
    amount: "Rp 12.500.000",
    status: "Lunas",
    progress: 100,
  },
  {
    no: "#INV-0032",
    customer: "CV Sinar Abadi",
    date: "15 Sep 2026",
    amount: "Rp 4.200.000",
    status: "Sebagian",
    progress: 60,
  },
  { no: "#INV-0033", customer: "Toko Berkah", date: "20 Sep 2026", amount: "Rp 980.000", status: "Belum", progress: 0 },
]
