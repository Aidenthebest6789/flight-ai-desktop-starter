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
    date: "2026-12-12",
    tag: "new",
    title: "Update 2.4.8 (Beta Update 4.8) - Stability & Polish",
    changes: [
      "Fixed NSIS installer build warning (unused uninstall feedback function now properly referenced).",
      "Updated default model from deprecated \"llama-3.1-8b-instant\" to current Groq default \"openai/gpt-oss-120b\".",
      "Added model validation via resolveModel() - invalid saved models now fall back to provider defaults automatically.",
      "Added Beta badge in sidebar and About section with explanatory notice.",
      "Update Log: Added \"Next Update Release\" section with predicted date; tags changed to \"Latest Version\", \"Previous\", \"Planned\", \"Scheduled\".",
      "Modernized \"Check for Updates\" button with rotating refresh icon and hover animations.",
      "Plugin page completely redesigned with modern card layout, status badges, styled toggles.",
      "Settings auto-save improved: Enter key saves, close button validates before closing, error handling preserved.",
      "Assistant messages now have internal scroll (max-height 65vh) for long responses.",
      "Composer compacted: reduced padding, added AI warning + hint inline on one line.",
      "Close buttons (Settings, Rename, Notifications) styled as consistent 36×36px icon buttons.",
      "Light theme support added for all new components (Beta badge, Plugin cards, Update Log sections).",
      "Whole new app"
    ]
  },

  {
    version: "2.4.7 (Beta 4.7)",
    date: "2026-12-12",
    tag: "old",
    title: "Update 2.4.7 (Beta Update 4.7)",
    changes: [
      "Enhanced model selection logic and general usability.",
      "Resolved problems related to the switching between the paid and fixed models.",
      "Performed multiple small bug fixes and performance enhancements.",
      "Introduced a \"Upcoming Updates\" section to the update log.",
      "Stripped away all false or misleading information in the update log.",
      "Reworked the old model dropdown and provided two new ones: one with free models/providers and the other with paid models/providers.",
      "The old Uninstall menu was replaced with a better maintenance menu, which includes the repair functionality along with the old uninstallation one.",
      "Eliminated the \"Save Settings\" button in the manual and automated the process of saving settings, with success messages displayed for successful saves and error messages displayed if there is any failure.",
      "Reworked UI.",
      "Added Network Detection feature.",
      "Tag for \"Most Recent\" version was changed to \"Latest.\"",
      "Tag for \"Old\" version replaced with \"Previous.\"",
      "Introduced a Beta note for the app",
      "Updated the log to show (Beta Update X.X) format for all entries.",
      "Notification system improved for better user experience. Notifications disappear after a short duration automatically."
    ]
  },

  {
    version: "2.4.6 (Beta 4.6)",
    date: "2026-12-08",
    tag: "old",
    title: "Update 2.4.6 (Beta Update 4.6)",
    changes: [
      "Removed the OpenAI compatible provider from the list of providers.",
      "Set Llama 3.1 8B Instant as the default model. (Removed)",
      "Switched from using the OpenAI compatible provider to the dedicated paid provider, Anthropic.",
      "Upgraded the model selection interface to indicate the current selection more prominently.",
      "Introduced Version Tags"
    ]
  },

  {
    version: "2.4.5 (Beta 4.5)",
    date: "2026-12-08",
    tag: "old",
    title: "Update 2.4.5 (Beta Update 4.5)",
    changes: [
      "Added Anthropic as a new provider along with support for Claude models.",
      "Enhanced model selection through synchronization of the model dropdown to the selected provider.",
      "Enabled automatic setting of the base URL according to the selected provider.",
      "Added more free models with all models available for free except Claude models.",
      "Introduced the update log."
    ]
  },

];

// Planned changes for the next update — edit this array to add/remove items
const PLANNED_NEXT_UPDATE = [
  "Removing \"Relaunch after updating\" option in favor of relaunching app automatically after updates.",
  "Combining \"Animations\" and \"Reduce motion\" options into a new \"Animations\" switch.",
  "Repositioning the \"Use Hardware Acceleration\" option within an \"Advanced Settings\" category.",
  "Combined \"Flight AI\" and \"Update Log\" to one settings tab.",
  "Start of the website to provide information and the download for personal-ai",
  "More features and improvements to be announced...sfc",
  "More features and improvements to be announced soon..."
];

// Predicted date for next update release
const NEXT_UPDATE_PREDICTED = "2026-12-20 at 5:30PM EST";

module.exports = { UPDATE_LOG, PLANNED_NEXT_UPDATE, NEXT_UPDATE_PREDICTED };
