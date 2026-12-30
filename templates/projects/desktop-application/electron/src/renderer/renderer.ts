declare global {
  interface Window { api: { appVersion(): Promise<string> } }
}

window.api.appVersion().then((version) => {
  const el = document.getElementById('version');
  if (el) el.textContent = `Version ${version}`;
});
