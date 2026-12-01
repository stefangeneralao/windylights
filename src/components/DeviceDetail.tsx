import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { devices } from "../lib/devices";
import { fetchSchedule, saveSchedule, fetchRelayState, fetchDeviceIp, type ScheduleRule } from "../lib/api";
import { DeviceNotFound } from "./DeviceNotFound";
import { DeviceDetailHeader } from "./DeviceDetailHeader";
import { ScheduleSection } from "./ScheduleSection";

export function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const device = devices.find((d) => d.id === id);

  const [rules, setRules] = useState<ScheduleRule[] | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [isOn, setIsOn] = useState<boolean | null>(null);
  const [ip, setIp] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchSchedule(id, device?.gen ?? 1).then((r) =>
      setRules(r ? [...r].sort((a, b) => a.time.localeCompare(b.time)) : r),
    );
    fetchRelayState(id).then(setIsOn);
    fetchDeviceIp(id, device?.gen ?? 1).then(setIp);
  }, [id]);

  async function save(updated: ScheduleRule[]) {
    if (!id) return;
    setSaveStatus("saving");
    const ok = await saveSchedule(id, updated, device?.gen ?? 1);
    setSaveStatus(ok ? "ok" : "error");
  }

  if (!device) {
    return <DeviceNotFound onBack={() => navigate(-1)} />;
  }

  function handleAdd(rule: ScheduleRule) {
    const updated = (rules ? [...rules, rule] : [rule]).sort((a, b) =>
      a.time.localeCompare(b.time),
    );
    setRules(updated);
    save(updated);
  }

  function handleEdit(index: number, rule: ScheduleRule) {
    const updated = (rules ?? []).map((r, i) => (i === index ? rule : r)).sort(
      (a, b) => a.time.localeCompare(b.time),
    );
    setRules(updated);
    save(updated);
  }

  function handleDelete(index: number) {
    const updated = (rules ?? []).filter((_, i) => i !== index);
    setRules(updated);
    save(updated);
  }

  return (
    <main className="h-dvh bg-zinc-100 flex flex-col overflow-hidden">
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(80% 40% at 50% 0%, rgba(253,224,71,0.18), transparent 70%)",
        }}
      />
      <DeviceDetailHeader name={device.name} isOn={isOn} onBack={() => navigate(-1)} />
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-sm mx-auto px-4 pb-28 flex flex-col gap-6">
          {/* Fixed height so the page does not jump when the IP loads */}
          <div className="min-h-[44px] flex">
            {ip && (
              <a
                href={`http://${ip}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open Shelly dashboard at ${ip}`}
                className="min-h-[44px] flex items-center gap-2 px-1 text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                {ip}
                <ExternalLink size={14} />
              </a>
            )}
          </div>
          <ScheduleSection
            rules={rules}
            saveStatus={saveStatus}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onAdd={handleAdd}
          />
        </div>
      </div>
    </main>
  );
}
