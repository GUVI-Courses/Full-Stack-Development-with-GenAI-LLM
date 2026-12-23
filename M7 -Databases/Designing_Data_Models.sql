
-- =====================================================
-- FILE 2: DESIGNING DATA MODELS THROUGH NORMALIZATION
-- Database: SunriseClinic
-- =====================================================


-- STEP 1: CREATE DEMONSTRATION DATABASE

DROP DATABASE IF EXISTS MessyClinicDemo;

CREATE DATABASE MessyClinicDemo;

USE MessyClinicDemo;


-- STEP 2: CREATE AN UNNORMALIZED TABLE

CREATE TABLE Messy_Appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_name VARCHAR(100),
    patient_phone VARCHAR(15),
    doctor_name VARCHAR(100),
    doctor_specialization VARCHAR(50),
    appointment_date DATE,
    medicine VARCHAR(100)
);


-- STEP 3: INSERT SAMPLE RECORDS

INSERT INTO Messy_Appointments
(patient_name, patient_phone, doctor_name,
 doctor_specialization, appointment_date, medicine)
VALUES
('John Carter', '555-201-3344', 'Dr. Emily Chen',
 'Cardiology', '2026-07-13', 'Amlodipine 5mg'),

('John Carter', '555-201-3344', 'Dr. Emily Chen',
 'Cardiology', '2026-08-10', 'Amlodipine 5mg'),

('Lisa Anderson', '555-402-7712', 'Dr. Sarah Thompson',
 'Orthopedics', '2026-07-13', 'Ibuprofen 400mg');


-- STEP 4: DISPLAY UNNORMALIZED DATA

SELECT * FROM Messy_Appointments;


-- STEP 5: PROVE THE DUPLICATION

SELECT
    patient_phone,
    COUNT(*) AS times_repeated
FROM Messy_Appointments
WHERE patient_name = 'John Carter'
GROUP BY patient_phone;


-- STEP 6: SWITCH TO THE MAIN DATABASE

USE SunriseClinic;


-- STEP 7: ENSURE REQUIRED SAMPLE DOCTORS EXIST

INSERT INTO Doctors (full_name, specialization)
SELECT 'Dr. Emily Chen', 'Cardiology'
WHERE NOT EXISTS (
    SELECT 1 FROM Doctors
    WHERE full_name = 'Dr. Emily Chen'
);

INSERT INTO Doctors (full_name, specialization)
SELECT 'Dr. Michael Reyes', 'Pediatrics'
WHERE NOT EXISTS (
    SELECT 1 FROM Doctors
    WHERE full_name = 'Dr. Michael Reyes'
);

INSERT INTO Doctors (full_name, specialization)
SELECT 'Dr. Sarah Thompson', 'Orthopedics'
WHERE NOT EXISTS (
    SELECT 1 FROM Doctors
    WHERE full_name = 'Dr. Sarah Thompson'
);


-- STEP 8: CREATE THE SPECIALIZATIONS TABLE

CREATE TABLE IF NOT EXISTS Specializations (
    specialization_id INT PRIMARY KEY AUTO_INCREMENT,
    specialization_name VARCHAR(50),
    room_number VARCHAR(10)
);


-- INSERT SPECIALIZATIONS WITHOUT DUPLICATING EXISTING RECORDS

INSERT INTO Specializations
(specialization_name, room_number)
SELECT 'Cardiology', 'Room 101'
WHERE NOT EXISTS (
    SELECT 1 FROM Specializations
    WHERE specialization_name = 'Cardiology'
);

INSERT INTO Specializations
(specialization_name, room_number)
SELECT 'Pediatrics', 'Room 150'
WHERE NOT EXISTS (
    SELECT 1 FROM Specializations
    WHERE specialization_name = 'Pediatrics'
);

INSERT INTO Specializations
(specialization_name, room_number)
SELECT 'Orthopedics', 'Room 204'
WHERE NOT EXISTS (
    SELECT 1 FROM Specializations
    WHERE specialization_name = 'Orthopedics'
);


-- VERIFY SPECIALIZATIONS

SELECT * FROM Specializations;


-- STEP 9: ADD THE SPECIALIZATION_ID COLUMN IF MISSING

SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'SunriseClinic'
      AND TABLE_NAME = 'Doctors'
      AND COLUMN_NAME = 'specialization_id'
);

SET @sql = IF(
    @column_exists = 0,
    'ALTER TABLE Doctors ADD COLUMN specialization_id INT NULL',
    'SELECT "specialization_id column already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- STEP 10: LINK DOCTORS TO THEIR SPECIALIZATIONS

UPDATE Doctors d
JOIN Specializations s
    ON s.specialization_name = 'Cardiology'
SET d.specialization_id = s.specialization_id
WHERE d.full_name = 'Dr. Emily Chen';

UPDATE Doctors d
JOIN Specializations s
    ON s.specialization_name = 'Pediatrics'
SET d.specialization_id = s.specialization_id
WHERE d.full_name = 'Dr. Michael Reyes';

UPDATE Doctors d
JOIN Specializations s
    ON s.specialization_name = 'Orthopedics'
SET d.specialization_id = s.specialization_id
WHERE d.full_name = 'Dr. Sarah Thompson';


-- ADD FOREIGN KEY ONLY IF IT DOES NOT ALREADY EXIST

SET @fk_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'SunriseClinic'
      AND TABLE_NAME = 'Doctors'
      AND CONSTRAINT_NAME = 'fk_specialization'
      AND CONSTRAINT_TYPE = 'FOREIGN KEY'
);

SET @sql = IF(
    @fk_exists = 0,
    'ALTER TABLE Doctors
     ADD CONSTRAINT fk_specialization
     FOREIGN KEY (specialization_id)
     REFERENCES Specializations(specialization_id)',
    'SELECT "Foreign key already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- STEP 11: VERIFY THE DOCTOR-SPECIALIZATION RELATIONSHIP

SELECT
    d.full_name,
    s.specialization_name,
    s.room_number
FROM Doctors d
JOIN Specializations s
    ON d.specialization_id = s.specialization_id;


-- STEP 12: DEMONSTRATE THE BENEFIT OF NORMALIZATION

UPDATE Specializations
SET room_number = 'Room 102'
WHERE specialization_name = 'Cardiology';


-- VERIFY THE UPDATED ROOM NUMBER

SELECT
    d.full_name,
    s.specialization_name,
    s.room_number
FROM Doctors d
JOIN Specializations s
    ON d.specialization_id = s.specialization_id
WHERE s.specialization_name = 'Cardiology';


-- STEP 13: ENSURE JOHN CARTER EXISTS

INSERT INTO Patients
(full_name, contact_number, date_of_birth)
SELECT
    'John Carter',
    '555-201-3344',
    '1990-01-01'
WHERE NOT EXISTS (
    SELECT 1 FROM Patients
    WHERE full_name = 'John Carter'
);


-- ENSURE TWO DEMONSTRATION APPOINTMENTS EXIST

INSERT INTO Appointments
(patient_id, doctor_id, appointment_date, appointment_time)
SELECT
    p.patient_id,
    d.doctor_id,
    '2026-07-13',
    '10:00:00'
FROM Patients p
JOIN Doctors d
    ON d.full_name = 'Dr. Emily Chen'
WHERE p.full_name = 'John Carter'
AND NOT EXISTS (
    SELECT 1
    FROM Appointments a
    WHERE a.patient_id = p.patient_id
      AND a.doctor_id = d.doctor_id
      AND a.appointment_date = '2026-07-13'
      AND a.appointment_time = '10:00:00'
);

INSERT INTO Appointments
(patient_id, doctor_id, appointment_date, appointment_time)
SELECT
    p.patient_id,
    d.doctor_id,
    '2026-08-10',
    '11:00:00'
FROM Patients p
JOIN Doctors d
    ON d.full_name = 'Dr. Emily Chen'
WHERE p.full_name = 'John Carter'
AND NOT EXISTS (
    SELECT 1
    FROM Appointments a
    WHERE a.patient_id = p.patient_id
      AND a.doctor_id = d.doctor_id
      AND a.appointment_date = '2026-08-10'
      AND a.appointment_time = '11:00:00'
);


-- STEP 14: VERIFY PATIENT DATA

SELECT
    patient_id,
    full_name,
    contact_number
FROM Patients
WHERE full_name = 'John Carter';


-- COUNT JOHN CARTER'S APPOINTMENTS AND PATIENT RECORDS

SELECT
    (SELECT COUNT(*)
     FROM Appointments a
     JOIN Patients p
        ON a.patient_id = p.patient_id
     WHERE p.full_name = 'John Carter'
    ) AS johns_appointments,

    (SELECT COUNT(*)
     FROM Patients
     WHERE full_name = 'John Carter'
    ) AS johns_patient_records;


-- STEP 15: CLEAN UP DEMONSTRATION DATABASE

DROP DATABASE MessyClinicDemo;


-- STEP 16: FINAL STRUCTURE CHECK

DESCRIBE Doctors;

DESCRIBE Specializations;


-- FINAL VERIFICATION

SHOW TABLES;
