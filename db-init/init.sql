CREATE DATABASE IF NOT EXISTS ambulance_checklist;

USE ambulance_checklist;

CREATE TABLE
    IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
    );

CREATE TABLE
    IF NOT EXISTS vehicles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
    );

CREATE TABLE
    IF NOT EXISTS checklist_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        checked BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles (id) ON DELETE CASCADE
    );

CREATE DATABASE IF NOT EXISTS ambulance_checklist;

USE ambulance_checklist;

CREATE TABLE
    IF NOT EXISTS vehicles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
    );

CREATE TABLE
    IF NOT EXISTS checklist_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vehicle_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        checked BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles (id) ON DELETE CASCADE
    );

-- Popolazione
INSERT INTO
    vehicles (name)
VALUES
    ('Ambulanza 1'),
    ('Ambulanza 2'),
    ('Ambulanza 3');

INSERT INTO
    checklist_items (vehicle_id, name)
VALUES
    (1, 'Estintore'),
    (1, 'Kit Primo Soccorso'),
    (1, 'Torcia'),
    (2, 'Estintore'),
    (2, 'Kit Primo Soccorso'),
    (2, 'Torcia'),
    (3, 'Estintore'),
    (3, 'Kit Primo Soccorso'),
    (3, 'Torcia');