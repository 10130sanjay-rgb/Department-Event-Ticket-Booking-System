-- Run this once to set up the database

CREATE DATABASE IF NOT EXISTS ticket_booking;
USE ticket_booking;

CREATE TABLE IF NOT EXISTS events (
  id               INT PRIMARY KEY AUTO_INCREMENT,
  name             VARCHAR(255) NOT NULL,
  department       VARCHAR(255) NOT NULL,
  event_date       VARCHAR(50)  NOT NULL,
  event_time       VARCHAR(50)  NOT NULL,
  venue            VARCHAR(255) NOT NULL,
  ticket_price     DECIMAL(10,2) NOT NULL,
  available_tickets INT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  name         VARCHAR(255)  NOT NULL,
  email        VARCHAR(255)  NOT NULL,
  department   VARCHAR(255)  NOT NULL,
  tickets      INT           NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  booked_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert the sample event (only once)
INSERT INTO events (name, department, event_date, event_time, venue, ticket_price, available_tickets)
VALUES (
  'Tech Innovators Seminar 2026',
  'Computer Science and Engineering',
  '25 April 2026',
  '10:00 AM',
  'Seminar Hall A',
  150.00,
  100
);
