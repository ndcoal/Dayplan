import type { Metadata } from "next";
import { SettingsPanel } from "@/components/settings/SettingsPanel";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "Manage your DayWise theme and local data: follow the system theme, export everything saved in this browser, or clear it.",
  alternates: { canonical: "/settings" },
};

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Settings</h1>
        <p className="muted mt-2 max-w-2xl">
          Theme and data controls for this device. DayWise has no account system — what you see here is what
          is stored on your device.
        </p>
      </div>
      <SettingsPanel />
    </div>
  );
}
