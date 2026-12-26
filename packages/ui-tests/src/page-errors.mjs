// Runs first on every page: what any script on it throws, for the suites to report.
export const ERRORS = `<script>
  window.pageErrors = [];
  addEventListener("error", (event) => event.message && pageErrors.push(event.message));
  addEventListener("unhandledrejection", (event) => pageErrors.push(String(event.reason)));
</script>`;
