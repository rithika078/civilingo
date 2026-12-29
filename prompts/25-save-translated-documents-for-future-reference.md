# Prompt 25: Save translated documents for future reference

**App:** Civilingo | **Category:** Tools | **Mode:** Offline-First

- **UI copy:** *Save to My Documents*
- **In app:** Saved → **Offline Document Vault (#25)**
- **Detailed prompt:** Package this translation, plain-language summary, or checklist into a structured local record for offline access. Include a clear title, document category, source/target language, date saved, optional tags (e.g., *Passport*, *Pending*, *Verified*), and key extracted fields (dates, reference numbers, deadlines). Keep all data stored strictly on the user's device, with easy options to rename, review, export, or delete it later.

## Offline Vault Record Schema

```json
{
  "id": "doc_example_01",
  "title": "Passport Checklist",
  "category": "Checklist",
  "language": "English",
  "tags": [
    "Passport",
    "Pending"
  ],
  "createdAt": "2026-12-29T00:00:00.000Z",
  "summary": "Short preview shown on the vault card.",
  "content": "Full plain-text translation, summary, or checklist stored locally."
}
```

Stored strictly on-device (`localStorage` key `civilingo_saved_docs`) with rename, tag, search, `.txt`/`.json` export, and delete controls.
