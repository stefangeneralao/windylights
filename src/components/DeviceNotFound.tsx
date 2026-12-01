export function DeviceNotFound({ onBack }: { onBack: () => void }) {
  return (
    <main className="min-h-dvh bg-zinc-100 flex flex-col items-center justify-center p-6">
      <p className="text-zinc-500">Device not found.</p>
      <button
        onClick={onBack}
        className="mt-4 text-zinc-500 hover:text-zinc-800 transition-colors underline"
      >
        Back
      </button>
    </main>
  );
}
