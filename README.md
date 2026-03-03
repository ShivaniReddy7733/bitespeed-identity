# Bitespeed Identity Reconciliation API

## Tech Stack
- Node.js
- Express.js
- PostgreSQL (Neon)
- pg library

## Endpoint

POST /identify

### Request Body
{
  "email": "string (optional)",
  "phoneNumber": "string (optional)"
}

### Response Format
{
  "contact": {
    "primaryContactId": number,
    "emails": [],
    "phoneNumbers": [],
    "secondaryContactIds": []
  }
}

## How to Run Locally

1. Clone the repository
2. Run `npm install`
3. Add `.env` file with:
   DATABASE_URL=your_database_url
4. Run `npm run dev`
5. Server runs on http://localhost:3000