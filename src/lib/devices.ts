export interface Device {
  id: string;
  name: string;
  gen?: 1 | 3;
}

export const devices: Device[] = [
  { id: "shelly-0", name: "Plantor" },
  { id: "shelly-1", name: "Julstjärna sovrum" },
  { id: "shelly-2", name: "Aniniput", gen: 3 },
  { id: "shelly-3", name: "Kontor" },
  { id: "shelly-4", name: "Matbord" },
  { id: "shelly-5", name: "Soffa" },
  { id: "shelly-6", name: "Slinga sovrum", gen: 3 },
  { id: "shelly-7", name: "Julslinga utomhus", gen: 3 },
  { id: "shelly-8", name: "Julstjärna fågelfönster", gen: 3 },
  { id: "shelly-9", name: "Julstjärna högtalarfönster", gen: 3 },
  { id: "shelly-10", name: "Julstjärna bordsfönster" },
  { id: "shelly-11", name: "Julstjärna köksfönster", gen: 3 },
];
