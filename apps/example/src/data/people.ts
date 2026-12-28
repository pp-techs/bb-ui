export type Person = {
  id: string;
  name: string;
  email: string;
  title: string;
  department: string;
  joined: string;
  status: "Active" | "On leave" | "Invited";
};

export const departments = ["Engineering", "People", "Sales", "Warehouse"];

const names = [
  "Ada Lovelace",
  "Alan Turing",
  "Barbara Liskov",
  "Claude Shannon",
  "Donald Knuth",
  "Edith Clarke",
  "Frances Allen",
  "Grace Hopper",
  "Hedy Lamarr",
  "Jean Bartik",
  "Katherine Johnson",
  "Margaret Hamilton",
  "Niklaus Wirth",
  "Radia Perlman",
];
const titles = ["Engineer", "HR specialist", "Account manager", "Storekeeper"];

export const people: Person[] = names.map((name, i) => ({
  id: `E${String(i + 1).padStart(3, "0")}`,
  name,
  email: `${name.split(" ")[0].toLowerCase()}@example.com`,
  title: titles[i % titles.length],
  department: departments[i % departments.length],
  joined: `${2020 + (i % 6)}-0${(i % 9) + 1}-15`,
  status: i % 6 === 4 ? "On leave" : i % 7 === 6 ? "Invited" : "Active",
}));

export const requests = [
  { id: "1", person: "Donald Knuth", what: "Annual leave, 3 days", when: "2 – 4 Feb" },
  { id: "2", person: "Edith Clarke", what: "Forgot to clock out", when: "28 Jan" },
  { id: "3", person: "Grace Hopper", what: "Working from home, 1 day", when: "30 Jan" },
];
