
-- =====================================================
-- FILE 4: WORKING WITH RELATIONSHIPS,
-- PRIMARY KEYS AND FOREIGN KEYS
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: DISPLAY PATIENT PRIMARY KEYS

SELECT
    patient_id,
    full_name
FROM Patients;


-- STEP 2: DEMONSTRATE AUTO_INCREMENT

INSERT INTO Patients
(full_name, contact_number, date_of_birth)
VALUES
('Test Patient', '555-999-1111', '2000-01-01');

-- Store the newly generated patient ID
SET @test_patient_id = LAST_INSERT_ID();

-- Verify the inserted patient
SELECT *
FROM Patients
WHERE patient_id = @test_patient_id;


-- STEP 3: VERIFY FOREIGN KEY RELATIONSHIPS

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE REFERENCED_TABLE_NAME IS NOT NULL
AND TABLE_SCHEMA = 'SunriseClinic';


-- STEP 4: CHECK EXISTING CHILD RECORDS

-- Find a patient who has an appointment
SET @existing_patient_id = (
    SELECT patient_id
    FROM Appointments
    ORDER BY appointment_id
    LIMIT 1
);

SELECT *
FROM Appointments
WHERE patient_id = @existing_patient_id;


-- STEP 5: CREATE DEMONSTRATION TABLES

DROP TABLE IF EXISTS Demo_Appointments;
DROP TABLE IF EXISTS Demo_Doctor_Schedules;
DROP TABLE IF EXISTS Demo_Patients;


-- Create parent table
CREATE TABLE Demo_Patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100)
);


-- Create child table with ON DELETE CASCADE
CREATE TABLE Demo_Appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    appointment_date DATE,
    FOREIGN KEY (patient_id)
        REFERENCES Demo_Patients(patient_id)
        ON DELETE CASCADE
);


-- STEP 6: INSERT DEMONSTRATION RECORDS

INSERT INTO Demo_Patients (full_name)
VALUES ('Cascade Test Patient');

SET @cascade_patient_id = LAST_INSERT_ID();


INSERT INTO Demo_Appointments
(patient_id, appointment_date)
VALUES
(@cascade_patient_id, '2026-07-25');


-- Verify parent record
SELECT *
FROM Demo_Patients;


-- Verify child record
SELECT *
FROM Demo_Appointments;


-- STEP 7: DEMONSTRATE ON DELETE CASCADE

DELETE FROM Demo_Patients
WHERE patient_id = @cascade_patient_id;


-- The related appointment should also be deleted
SELECT *
FROM Demo_Appointments;


-- STEP 8: DEMONSTRATE COMPOSITE PRIMARY KEY

CREATE TABLE Demo_Doctor_Schedules (
    doctor_id INT,
    day_of_week VARCHAR(10),
    shift_time VARCHAR(20),
    PRIMARY KEY (doctor_id, day_of_week)
);


-- Insert valid records
INSERT INTO Demo_Doctor_Schedules
VALUES
(1, 'Monday', '9:00-12:00'),
(1, 'Tuesday', '9:00-12:00');


-- Verify valid records
SELECT *
FROM Demo_Doctor_Schedules;


-- STEP 9: VERIFY DATABASE RELATIONSHIPS AGAIN

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE REFERENCED_TABLE_NAME IS NOT NULL
AND TABLE_SCHEMA = 'SunriseClinic';


-- STEP 10: CLEAN UP DEMONSTRATION TABLES

DROP TABLE IF EXISTS Demo_Appointments;
DROP TABLE IF EXISTS Demo_Doctor_Schedules;
DROP TABLE IF EXISTS Demo_Patients;


-- Remove the temporary patient created in Step 2
DELETE FROM Patients
WHERE patient_id = @test_patient_id;


-- FINAL VERIFICATION

SELECT *
FROM Patients
WHERE full_name = 'Test Patient';

SHOW TABLES;
