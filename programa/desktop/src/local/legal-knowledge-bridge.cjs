// Boundary for the local legislation search IPC. Kept free of Electron so
// the authorization contract can be tested without launching the desktop app.
function legalSearchAuthorization({ mode, isMainFrame, senderOrigin, expectedOrigin }) {
  return mode === "local"
    && isMainFrame === true
    && typeof senderOrigin === "string"
    && typeof expectedOrigin === "string"
    && senderOrigin === expectedOrigin;
}

function unavailable(reason) {
  return { state: "unavailable", reason, results: [] };
}

module.exports = { legalSearchAuthorization, unavailable };
