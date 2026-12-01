export interface Device {
  id: string;
  name: string;
  gen?: 1 | 3;
}

export const devices: Device[] = [
  { id: "shelly-0", name: "Plantor" },
  { id: "shelly-1", name: "Jul sovrum" },
  { id: "shelly-2", name: "Aniniput", gen: 3 },
  { id: "shelly-3", name: "Kontor" },
  { id: "shelly-4", name: "Matbord" },
  { id: "shelly-5", name: "Soffa" },
  { id: "shelly-6", name: "Slinga sovrum", gen: 3 },
  { id: "shelly-7", name: "Julslinga utomhus", gen: 3 },
  { id: "shelly-8", name: "Plug 53", gen: 3 },
  { id: "shelly-9", name: "Plug 112", gen: 3 },
  { id: "shelly-10", name: "Plug 113" },
  { id: "shelly-11", name: "Plug 151", gen: 3 },
];
