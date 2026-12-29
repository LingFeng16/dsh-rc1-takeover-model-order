// Host half of the rc.1 takeover bundle.
// The original settings-models Host half only declares one volatile config field that is
// projected to the browser. Recreate that schema here so the embedded client plugin still
// receives its credentialOnboarding SyncedConfigRef. The client behavior lives in client.js.
import z from './vendor/schemastery.mjs';

export const Config = z.object({
  credentialOnboarding: z.boolean().default(true).volatile(),
});

/** No Host-side behavior; the browser half is the embedded patched rc.1 bundles. */
export function apply() {}
