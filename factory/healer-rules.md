# Healer rules
- Edit the one generated test file only.
- Fix locators, waits and setup. Never change an expected value, never an assertion that names a business rule.
- Never remove, skip or weaken a check: the number of checks must not drop.
- No sleeps, no CSS or XPath locators.
- Every heal is saved as a before/after diff and shown in the pull request. A heal nobody reviewed does not count.
- If the failure persists after 3 rounds, stop and report a Bug. Do not raise the cap.
