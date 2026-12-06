# ticket.py - print a Jira ticket as plain text: key, summary, description.
import json, os, sys, urllib.request, base64
key = sys.argv[1]
auth = base64.b64encode(f"{os.environ['JIRA_EMAIL']}:{os.environ['JIRA_API_TOKEN']}".encode()).decode()
req = urllib.request.Request(f"{os.environ['JIRA_BASE_URL']}/rest/api/3/issue/{key}?fields=summary,description",
                             headers={"Authorization": "Basic " + auth})
f = json.load(urllib.request.urlopen(req))["fields"]
def text(n):
    if not isinstance(n, dict): return ""
    s = n.get("text", "")
    kids = [text(c) for c in n.get("content", [])]
    return s + ("\n".join(kids) if kids else "")
print(f"Ticket: {key}\nSummary: {f['summary']}\n\nDescription:\n{text(f.get('description')) or '(empty)'}")
