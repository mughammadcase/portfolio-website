/**
 * Greets anyone that opens the browser console and shows how long their browser took to reach this page.
 */

export function initConsoleMessage() {
  // The browser times every page load and keeps the results in a list
  const timing = performance.getEntriesByType("navigation")[0];

  // end time - start time = how long it took.
  const lookup = timing.domainLookupEnd - timing.domainLookupStart;
  const connect = timing.connectEnd - timing.connectStart;
  const wait = timing.responseStart - timing.requestStart;

  console.log("You followed the cable all the way here.");
  console.log("Finding my address (DNS):", Math.round(lookup), "ms");
  console.log("Connecting to the server:", Math.round(connect), "ms");
  console.log("Waiting for its answer:", Math.round(wait), "ms");
}
