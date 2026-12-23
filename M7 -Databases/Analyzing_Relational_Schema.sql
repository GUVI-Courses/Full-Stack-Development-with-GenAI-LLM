
-- =====================================================
-- FILE 8: ANALYZING AND REFINING A RELATIONAL SCHEMA
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: SHOW ALL TABLES

SHOW TABLES;


-- STEP 2: DESCRIBE THE PATIENTS TABLE

DESCRIBE Patients;


-- STEP 3: DESCRIBE THE DOCTORS TABLE

DESCRIBE Doctors;


-- STEP 4: DESCRIBE THE APPOINTMENTS TABLE

DESCRIBE Appointments;


-- STEP 5: DESCRIBE THE BILLING TABLE

DESCRIBE Billing;


-- STEP 6: SHOW THE COMPLETE STRUCTURE OF PATIENTS

SHOW CREATE TABLE Patients;


-- STEP 7: SHOW THE COMPLETE STRUCTURE OF DOCTORS

SHOW CREATE TABLE Doctors;


-- STEP 8: SHOW THE COMPLETE STRUCTURE OF APPOINTMENTS

SHOW CREATE TABLE Appointments;


-- STEP 9: SHOW THE COMPLETE STRUCTURE OF BILLING

SHOW CREATE TABLE Billing;


-- STEP 10: CHECK FOREIGN KEY RELATIONSHIPS

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'SunriseClinic'
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;


-- STEP 11: COUNT RECORDS IN EVERY TABLE

SELECT COUNT(*) AS Total_Patients
FROM Patients;

SELECT COUNT(*) AS Total_Doctors
FROM Doctors;

SELECT COUNT(*) AS Total_Appointments
FROM Appointments;

SELECT COUNT(*) AS Total_Billing_Records
FROM Billing;

SELECT COUNT(*) AS Total_Specializations
FROM Specializations;


-- STEP 12: DISPLAY THE COMPLETE HOSPITAL REPORT

SELECT
    p.full_name AS Patient,
    d.full_name AS Doctor,
    s.specialization_name,
    a.appointment_date,
    a.appointment_time,
    b.consultation_fee,
    b.status
FROM Appointments a
JOIN Patients p
    ON a.patient_id = p.patient_id
JOIN Doctors d
    ON a.doctor_id = d.doctor_id
LEFT JOIN Specializations s
    ON d.specialization_id = s.specialization_id
LEFT JOIN Billing b
    ON a.appointment_id = b.appointment_id
ORDER BY a.appointment_date DESC,
         a.appointment_time DESC;


-- STEP 13: CHECK INDEXES

SHOW INDEX FROM Patients;

SHOW INDEX FROM Doctors;

SHOW INDEX FROM Appointments;


-- STEP 14: SHOW DATABASE TABLE SIZE INFORMATION

SELECT
    TABLE_NAME,
    TABLE_ROWS,
    DATA_LENGTH,
    INDEX_LENGTH
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'SunriseClinic'
ORDER BY TABLE_NAME;


-- STEP 15: FINAL SCHEMA VERIFICATION

SHOW TABLES;

DESCRIBE Patients;

DESCRIBE Doctors;

DESCRIBE Appointments;

DESCRIBE Billing;

DESCRIBE Specializations;



