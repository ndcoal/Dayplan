import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How DayWise handles your data: what stays on your device, what never leaves it, and what would change if optional sync arrives.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "The short version",
    body: [
      "DayWise runs in your browser. Your calculations, text analysis, tasks, notes, plans, favourites and recently used tools are processed and stored on your device.",
      "There is no account system, no analytics and no advertising in this release. Nothing you type into a tool is sent to a server.",
    ],
  },
  {
    heading: "What is stored on your device",
    body: [
      "Tasks, notes and daily plans are saved in your browser's local database (IndexedDB). Your theme preference is saved in local storage. Favourite tools and the recently used list are also kept on the device.",
      "This data exists only in the browser you used. It is not backed up anywhere, and other people using the same browser profile can see it.",
    ],
  },
  {
    heading: "What leaves your device",
    body: [
      "Nothing from your tools. The app itself is served over HTTPS like any website, and standard, privacy-neutral web hosting logs may exist on the hosting provider side.",
      "If analytics, cookies or advertising are introduced later, they will be consent-based and this page will be updated before that happens.",
    ],
  },
  {
    heading: "Deleting your data",
    body: [
      "You can export everything stored locally as JSON, or clear it completely, from Settings → Your data.",
      "Clearing your browser's site data for DayWise also removes everything, because that is where it lives. Local browser storage is not a backup.",
    ],
  },
  {
    heading: "If accounts and sync arrive",
    body: [
      "A future optional account system would only exist for cross-device synchronisation and backup. It would be opt-in: DayWise would explain what would be uploaded and ask for explicit consent before any synchronisation is enabled.",
      "Until then, no cloud sync exists and none of your content is uploaded.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "A support contact route will be published on this page before public launch; it will also accept reports if you believe DayWise mishandles data.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Privacy</h1>
        <p className="muted mt-2">
          How DayWise treats your data — written to match what the product actually does today.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-bold">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="muted mt-3 leading-7">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
