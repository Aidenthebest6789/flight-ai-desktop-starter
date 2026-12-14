/* ==========================================================================
   Flight AI - Update Log
   --------------------------------------------------------------------------
   Add new updates on top (newest first). Each entry has:
   - version: string (shown as the header)
   - date: string (shown under the version)
   - tag: "new" if this is the latest update (shows a bold "Latest Version" badge), otherwise leave out or set to null
   - title: short title for the update
   - changes: list of strings, one per bullet point

   PLANNED_NEXT_UPDATE: optional array of strings for upcoming changes
   NEXT_UPDATE_PREDICTED: optional string for predicted release date (e.g., "2026-12-20")
   ========================================================================== */

const UPDATE_LOG = [

  {
    version: "2.4.8 (Beta 4.8)",
    date: "2026-12-14",
    tag: "new",
    title: "Flight AI — Launch Release",
    changes: [
      "Rebranded from Personal AI to Flight AI — new name, icon, and installer.",
      "Fixed internet detection with multi-endpoint fallback (no more false offline status).",
      "Fixed zoom controls — Ctrl+0 reset, Ctrl+- zoom out, Ctrl++ zoom in.",
      "Polished UI theme — layered shadows, gradients, focus rings, light theme, accent colors.",
      "App name now shows as Flight AI in Task Manager.",
      "App icon updated on taskbar and desktop shortcuts.",
    ]
  },

];

// Planned changes for the next update — edit this array to add/remove items
const PLANNED_NEXT_UPDATE = [
  "More features and improvements to be announced.",
];

// Predicted date for next update release
const NEXT_UPDATE_PREDICTED = "Unknown";

module.exports = { UPDATE_LOG, PLANNED_NEXT_UPDATE, NEXT_UPDATE_PREDICTED };
