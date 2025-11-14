export type RetroEntry = {
  id: string;        // uuid or timestamp-based
  weekLabel: string; // e.g. "Week 3 - Nov 14"
  createdAt: string; // ISO date
  title: string;
  content: string;   // multiline text
};

export type TodoItem = {
  id: string;
  text: string;
  createdAt: string;
};
