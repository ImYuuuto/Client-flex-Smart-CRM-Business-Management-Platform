CREATE DATABASE IF NOT EXISTS clientflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE clientflow;

-- =====================================
-- 1. COMPANIES
-- =====================================

CREATE TABLE companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(30),
    address TEXT,
    city VARCHAR(100),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================
-- 2. USERS
-- =====================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'employee') NOT NULL DEFAULT 'employee',
    phone VARCHAR(30),
    is_active tinyint(1) NOT NULL DEFAULT '1',
    token_version INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_users_company (company_id)
);

-- =====================================
-- 3. CUSTOMERS
-- =====================================

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    assigned_to INT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150),
    phone VARCHAR(30),
    company VARCHAR(150),
    city VARCHAR(100),
    address TEXT,
    status ENUM(
        'lead',
        'prospect',
        'customer',
        'inactive'
    ) DEFAULT 'lead',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies (id),
    FOREIGN KEY (assigned_to) REFERENCES users (id) ON DELETE SET NULL,
    INDEX idx_customers_company (company_id),
    INDEX idx_customers_status (company_id, status)
);

-- =====================================
-- 4. DEALS
-- =====================================

CREATE TABLE deals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    customer_id INT NOT NULL,
    assigned_to INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT DEFAULT NULL,
    value DECIMAL(12, 2) NOT NULL DEFAULT 0,
    stage ENUM(
        'new_lead',
        'contacted',
        'proposal_sent',
        'negotiation',
        'won',
        'lost'
    ) NOT NULL DEFAULT 'new_lead',
    expected_close_date DATE DEFAULT NULL,
    closed_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies (id),
    FOREIGN KEY (customer_id) REFERENCES customers (id),
    FOREIGN KEY (assigned_to) REFERENCES users (id),
    CONSTRAINT chk_deals_value CHECK (value >= 0),
    INDEX idx_deals_company (company_id),
    INDEX idx_deals_stage (company_id, stage),
    INDEX idx_deals_company_assigned (company_id, assigned_to),
    INDEX idx_deals_company_closed (company_id, closed_at)
);

-- =====================================
-- 5. TASKS
-- =====================================

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    customer_id INT,
    assigned_to INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    status ENUM('pending', 'completed') DEFAULT 'pending',
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies (id),
    FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to) REFERENCES users (id),
    INDEX idx_tasks_company (company_id),
    INDEX idx_tasks_assigned (company_id, assigned_to)
);

-- =====================================
-- 6. ACTIVITIES
-- =====================================

CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    customer_id INT NOT NULL,
    user_id INT NOT NULL,
    type ENUM(
        'call',
        'email',
        'meeting',
        'other'
    ) NOT NULL DEFAULT 'other',
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    activity_date DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies (id),
    FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE RESTRICT,
    FOREIGN KEY (user_id) REFERENCES users (id),
    INDEX idx_activities_company (company_id, created_at),
    INDEX idx_activities_customer (company_id, customer_id),
    INDEX idx_activities_author (company_id, user_id),
    INDEX idx_activities_date (company_id, activity_date)
);

-- =====================================
-- 7. NOTES
-- =====================================

CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    customer_id INT NOT NULL,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies (id),
    FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE RESTRICT,
    FOREIGN KEY (user_id) REFERENCES users (id),
    INDEX idx_notes_company (company_id),
    INDEX idx_notes_customer (company_id, customer_id),
    INDEX idx_notes_author (company_id, user_id)
);

SHOW TABLES;