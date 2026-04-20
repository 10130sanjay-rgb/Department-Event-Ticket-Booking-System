const mysql = require('mysql2/promise');

// Connect without specifying a database first so we can create it
async function initDB() {
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sanjay@23',
  });

  // Create DB and tables if they don't exist
  await conn.query('CREATE DATABASE IF NOT EXISTS ticket_booking');
  await conn.query('USE ticket_booking');

  await conn.query(`
    CREATE TABLE IF NOT EXISTS events (
      id                INT PRIMARY KEY AUTO_INCREMENT,
      name              VARCHAR(255)  NOT NULL,
      department        VARCHAR(255)  NOT NULL,
      event_date        VARCHAR(50)   NOT NULL,
      event_time        VARCHAR(50)   NOT NULL,
      venue             VARCHAR(255)  NOT NULL,
      ticket_price      DECIMAL(10,2) NOT NULL,
      available_tickets INT           NOT NULL
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id           INT PRIMARY KEY AUTO_INCREMENT,
      name         VARCHAR(255)  NOT NULL,
      email        VARCHAR(255)  NOT NULL,
      department   VARCHAR(255)  NOT NULL,
      tickets      INT           NOT NULL,
      total_amount DECIMAL(10,2) NOT NULL,
      booked_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed event row only if table is empty
  const [rows] = await conn.query('SELECT COUNT(*) AS cnt FROM events');
  if (rows[0].cnt === 0) {
    await conn.query(`
      INSERT INTO events (name, department, event_date, event_time, venue, ticket_price, available_tickets)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      'Tech Innovators Seminar 2026',
      'Computer Science and Engineering',
      '25 April 2026',
      '10:00 AM',
      'Seminar Hall A',
      150.00,
      100
    ]);
    console.log('Event seeded successfully.');
  }

  await conn.end();
  console.log('Database initialised.');
}

// Pool used by the rest of the app
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Sanjay@23',
  database: 'ticket_booking',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = { pool, initDB };
