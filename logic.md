# Design Logic

## unified messages table

instead of making separate tables like:
- whatsapp_messages
- instagram_messages
- airbnb_messages

i used one common `messages` table for all platforms.

because all incoming messages are normalized into one common structure before storing them.

this makes:
- querying easier
- ai processing simpler
- analytics better
- conversation tracking cleaner

and it also keeps the backend less complex.

---

## conversation based structure

i created a separate `conversations` table to connect:
- guests
- reservations
- messages

because one guest can have multiple conversations across different channels.

this structure keeps the system more scalable and organized.

---

## ai metadata inside messages

fields like:

```sql
ai_drafted
agent_edited
auto_sent
confidence_score
query_type
```

were added directly inside the `messages` table because these values belong to each individual message.

this also makes tracking ai performance and human edits easier.

---

## separate ai_logs table

instead of storing ai analytics directly inside the messages table, i created a separate `ai_logs` table.

this stores:
- token usage
- response time
- model used

this keeps the main messages table cleaner and avoids unnecessary data clutter.

---

# Hardest Design Decision

the hardest part was deciding whether to create separate tables for every platform or use one common messages table.

separate tables could support platform specific features better, but querying and maintaining conversations across platforms would become complicated.

so i decided to use one unified `messages` table because every message is already normalized before storage. this keeps the architecture simpler, cleaner, and easier to scale in the future.
