// Host half of the unified DSH 0.4.0-rc.1 / 0.4.0-rc.2 takeover bundle.
// Both releases' settings-models Host half only declares one volatile config field that is
// projected to the browser. Recreate that schema here so the embedded client plugin still
// receives its credentialOnboarding SyncedConfigRef. Client behavior lives in client.js.
import z from './vendor/schemastery.mjs';

export const Config = z.object({
  credentialOnboarding: z.boolean().default(true).volatile(),
});

/** No Host-side behavior; the browser half is the embedded patched model UI bundles. */
export function apply() {}
