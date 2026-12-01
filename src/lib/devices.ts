export interface Device {
  id: string;
  name: string;
  ip: string;
  gen?: 1 | 3;
}

export const devices: Device[] = [
  { id: "shelly-0", name: "Plantor", ip: "192.168.0.200" },
  { id: "shelly-1", name: "Julstjärna sovrum", ip: "192.168.0.201" },
  { id: "shelly-2", name: "Aniniput", ip: "192.168.0.202", gen: 3 },
  { id: "shelly-3", name: "Kontor", ip: "192.168.0.203" },
  { id: "shelly-4", name: "Matbord", ip: "192.168.0.204" },
  { id: "shelly-5", name: "Soffa", ip: "192.168.0.205" },
  { id: "shelly-6", name: "Slinga sovrum", ip: "192.168.0.206", gen: 3 },
  { id: "shelly-7", name: "Julslinga utomhus", ip: "192.168.0.236", gen: 3 },
  { id: "shelly-8", name: "Julstjärna fågelfönster", ip: "192.168.0.53", gen: 3 },
  { id: "shelly-9", name: "Julstjärna högtalarfönster", ip: "192.168.0.112", gen: 3 },
  { id: "shelly-10", name: "Julstjärna bordsfönster", ip: "192.168.0.113" },
  { id: "shelly-11", name: "Julstjärna köksfönster", ip: "192.168.0.151", gen: 3 },
];
