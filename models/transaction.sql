-- SQL schema for Financial Tracker
CREATE DATABASE IF NOT EXISTS financial_tracker;
USE financial_tracker;

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  description VARCHAR(255) DEFAULT NULL,
  amount DECIMAL(10,2) NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(100) DEFAULT NULL,
  type ENUM('income','expense') NOT NULL DEFAULT 'expense',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
