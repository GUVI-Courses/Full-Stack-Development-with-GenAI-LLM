
-- =====================================================
-- FILE 7: IMPROVING QUERY PERFORMANCE USING INDEXING
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: CHECK EXISTING INDEXES

SHOW INDEX FROM Patients;


-- STEP 2: CREATE AN INDEX ON PATIENT NAME
-- Check first because File 3 may have created this index.

SET @index_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'Patients'
      AND INDEX_NAME = 'idx_patient_name'
);

SET @sql = IF(
    @index_exists = 0,
    'CREATE INDEX idx_patient_name ON Patients(full_name)',
    'SELECT "Index idx_patient_name already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SHOW INDEX FROM Patients;


-- STEP 3: CREATE AN INDEX ON DOCTOR SPECIALIZATION

SET @index_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'Doctors'
      AND INDEX_NAME = 'idx_doctor_specialization'
);

SET @sql = IF(
    @index_exists = 0,
    'CREATE INDEX idx_doctor_specialization ON Doctors(specialization_id)',
    'SELECT "Index idx_doctor_specialization already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SHOW INDEX FROM Doctors;


-- STEP 4: CREATE A COMPOSITE INDEX ON APPOINTMENTS
-- This index supports searches using doctor_id
-- and appointment_date together.

SET @index_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'Appointments'
      AND INDEX_NAME = 'idx_doctor_date'
);

SET @sql = IF(
    @index_exists = 0,
    'CREATE INDEX idx_doctor_date ON Appointments(doctor_id, appointment_date)',
    'SELECT "Index idx_doctor_date already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SHOW INDEX FROM Appointments;


-- STEP 5: SEARCH USING THE INDEXED PATIENT NAME

SELECT *
FROM Patients
WHERE full_name = 'John Carter';


-- STEP 6: SEARCH APPOINTMENTS FOR AN EXISTING DOCTOR

SET @doctor_id = (
    SELECT doctor_id
    FROM Doctors
    ORDER BY doctor_id
    LIMIT 1
);

SELECT *
FROM Appointments
WHERE doctor_id = @doctor_id;


-- STEP 7: SEARCH APPOINTMENTS BY DOCTOR AND DATE

SET @search_date = (
    SELECT appointment_date
    FROM Appointments
    WHERE doctor_id = @doctor_id
    ORDER BY appointment_date
    LIMIT 1
);

SELECT *
FROM Appointments
WHERE doctor_id = @doctor_id
  AND appointment_date = @search_date;


-- STEP 8: CHECK QUERY EXECUTION PLAN

EXPLAIN
SELECT *
FROM Patients
WHERE full_name = 'John Carter';


-- STEP 9: SHOW ALL INDEXES IN THE DATABASE TABLES

SHOW INDEX FROM Patients;
SHOW INDEX FROM Doctors;
SHOW INDEX FROM Appointments;


-- STEP 10: DROP THE PATIENT NAME INDEX
-- Demonstration: temporarily remove the index.

DROP INDEX idx_patient_name
ON Patients;

SHOW INDEX FROM Patients;


-- STEP 11: RECREATE THE PATIENT NAME INDEX

CREATE INDEX idx_patient_name
ON Patients(full_name);

SHOW INDEX FROM Patients;


-- =====================================================
-- FINAL VERIFICATION
-- =====================================================

SHOW INDEX FROM Patients;
SHOW INDEX FROM Doctors;
SHOW INDEX FROM Appointments;
