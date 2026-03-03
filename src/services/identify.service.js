const pool = require("../db");

exports.processIdentity = async (email, phoneNumber) => {

  // 1️⃣ Find matching contacts
  const result = await pool.query(
    `SELECT * FROM Contact 
     WHERE email = $1 OR phoneNumber = $2`,
    [email || null, phoneNumber || null]
  );

  const contacts = result.rows;

  // 2️⃣ If no matches → create new primary
  if (contacts.length === 0) {
    const insert = await pool.query(
      `INSERT INTO Contact (email, phoneNumber, linkPrecedence)
       VALUES ($1, $2, 'primary')
       RETURNING *`,
      [email || null, phoneNumber || null]
    );

    const newContact = insert.rows[0];

    return {
      primaryContactId: newContact.id,
      emails: newContact.email ? [newContact.email] : [],
      phoneNumbers: newContact.phonenumber ? [newContact.phonenumber] : [],
      secondaryContactIds: []
    };
  }

  // 3️⃣ Matches exist → determine primary

  let primary = contacts.find(c => c.linkprecedence === "primary");

  if (!primary) {
    // If somehow only secondaries were matched
    const linkedPrimary = await pool.query(
      `SELECT * FROM Contact WHERE id = $1`,
      [contacts[0].linkedid]
    );
    primary = linkedPrimary.rows[0];
  }

  // 4️⃣ Check if new information needs a secondary record

  const existingEmails = contacts.map(c => c.email);
  const existingPhones = contacts.map(c => c.phonenumber);

  const isNewEmail = email && !existingEmails.includes(email);
  const isNewPhone = phoneNumber && !existingPhones.includes(phoneNumber);

  if (isNewEmail || isNewPhone) {
    await pool.query(
      `INSERT INTO Contact (email, phoneNumber, linkedId, linkPrecedence)
       VALUES ($1, $2, $3, 'secondary')`,
      [email || null, phoneNumber || null, primary.id]
    );
  }

  // 5️⃣ Re-fetch all related contacts (after possible insert)

  const allContacts = await pool.query(
    `SELECT * FROM Contact 
     WHERE id = $1 OR linkedId = $1`,
    [primary.id]
  );

  const rows = allContacts.rows;

  const emails = [
    ...new Set(rows.map(r => r.email).filter(Boolean))
  ];

  const phoneNumbers = [
    ...new Set(rows.map(r => r.phonenumber).filter(Boolean))
  ];

  const secondaryIds = rows
    .filter(r => r.linkprecedence === "secondary")
    .map(r => r.id);

  return {
    primaryContactId: primary.id,
    emails,
    phoneNumbers,
    secondaryContactIds: secondaryIds
  };
};