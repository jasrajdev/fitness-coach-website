# ASCEND demo kit
Open public/ascend.html directly from the repo root or visit /proof in the Next.js app. No installation, network, model or subscription. Fictional data only. The local mock inbox and Sheet reset on reload. Use /ascend.html#leads to open the lead demo directly.

## Make starter — disconnected draft
Import starter.json in a blank scenario using More → Import blueprint. Leave scheduling off. Create a private custom webhook and map a sample object {"name":"Mia","email":"mia@example.org"}. Keep the webhook address server-side, never in the demo. Use a form service with a server-side webhook. Do not expose it in public code.
Connect both Google Sheets modules to a new empty Leads tab with headers Name, Email, Status in A1:C1. Confirm search column B equals the trimmed lowercase address. Enable continuation on no match and sequential processing. Verify that the no-match bundle reports zero total bundles before trusting the filter. If the search stops on an empty result, enable continuation and retest. Do not activate while unverified.
Add Row uses raw values. Confirm mapping to A/B/C after selecting the Sheet. Gmail must say Create a Draft. Connect a test mailbox and inspect the draft body mapping. Do not send. Use Run once with one sample at a time. 
1. Mia / mia@example.org → one row, one draft.
2. Mia / MIA@example.org → same counts.
3. Mia / mia@ → same counts.
4. Jan / jan@example.org → two rows, two drafts.
If Gmail fails after insert, reconcile Pending rows against drafts before retrying only the failed step. This is not a transactional guarantee. Names use a limited Latin-character sample rule. Adapt to buyer requirements. Never promote to real sending without recipient approval and a monitored test.
Local tests cost nothing. Make usage depends on executed modules and retries. Google and form plan limits apply. See https://help.make.com/blueprints and https://help.make.com/webhooks.

## 24 Dec 2026 • live integration test
Private test form → Make custom webhook → Google Sheets Search Rows → Add a Row → Gmail Create a Draft. Scheduling stayed off. One initial empty run did not process the form. The webhook queued the test records. Subsequent Run once executions consumed one each.

|Input in sequence|Sheet rows excluding header|Gmail drafts|
|---|---:|---:|
|Mia / mia@example.org|1|1|
|Two identical retries, MIA@example.org, then mia@|1|1|
|Jan / jan@example.org|2|2|

Both rows showed Pending. Checked the draft bodies against both rows. No matching sent messages. Fictional data only. This confirms supervised processing and email drafting, not unattended execution or email delivery. The public demo runs offline. No webhook address or Google credentials ship with the example.
