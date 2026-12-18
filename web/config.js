// Same-origin when served by the backend; localhost when opened as an extension or file.
// Before publishing the extension, replace the URL with your real HTTPS API.
window.PASSPATH_API = location.protocol.startsWith("http") ? "" : "http://localhost:3000";

// RemDesk is the notebook + community product. Set to true to bring back the parked PassPath exam features.
window.REMDESK_EXAM_MODE = false;

// Google Drive storage is not live yet: students are asked to save on one device. Set to true when Drive goes live (the notice and the "coming soon" label switch off).
window.REMDESK_DRIVE_LIVE = false;
