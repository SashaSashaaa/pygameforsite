const TESTER_KEY = "pyGameTester";

function isEnabled() {
  if (import.meta.env.DEV) return true;
  try {
    return localStorage.getItem(TESTER_KEY) === "1";
  } catch {
    return false;
  }
}

export const testerEnabled = isEnabled();
