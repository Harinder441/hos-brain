# LOCATIONS — key → path of your repos and folders

Skills resolve paths here instead of hard-coding them. A key that is missing or ambiguous → the agent asks.
hos reads every table row whose second cell is a path in backticks starting with `~/` or `/`, and offers it as a workspace.

Add one row per repo or folder. Example (not a row, because the line starts with text):
Example: `| api | ~/code/api | backend service, Node; PRs go to main |`

| key | path | about |
|---|---|---|
