# Question A — The Immediate Response

Dear Guest,

I am really sorry about the inconvenience caused, especially this late at night and before your guests arrive for breakfast. I have immediately escalated this issue to the on-ground support and maintenance team as urgent priority.

Someone from the team will contact you shortly and we will do our best to resolve the hot water issue as quickly as possible. We will also review the refund concern once the immediate situation is handled.

Thank you for bringing this to our attention.

### Why I chose this wording

I wanted the response to first acknowledge the guest’s frustration and urgency instead of sounding robotic. The reply focuses on reassurance, escalation, and quick action while avoiding defensive language or immediate refund promises before a human reviews the situation.

---

# Question B — The System Design

After detecting the complaint, the platform should automatically classify it as:
- high priority
- complaint
- operational issue

The system should immediately:
- alert the property manager
- notify the caretaker through WhatsApp/SMS/call escalation
- create a maintenance ticket
- mark the conversation as urgent inside the dashboard
- log the complaint and AI response in the database

Since it is 3am, the system should trigger emergency escalation rules instead of waiting for business hours.

If no human responds within 30 minutes:
- escalate to backup staff or senior operations manager
- send repeated alerts
- increase priority level
- notify leadership if SLA is breached

The system should also track:
- response time
- resolution time
- guest sentiment
- refund requests

for future operational analytics.

---

# Question C — The Learning

Since this is the third hot water complaint in two months, the system should identify this as a repeated operational pattern instead of treating it as an isolated issue.

I would build a recurring issue detection system that:
- tracks complaint frequency by property
- identifies repeated keywords like “hot water”
- generates automated maintenance alerts
- flags risky properties internally

For prevention, I would add:
- scheduled maintenance reminders
- mandatory pre-check-in equipment checks
- caretaker verification before guest arrival
- internal health scores for each property

This would help detect operational failures early and reduce repeated guest complaints in the future.
