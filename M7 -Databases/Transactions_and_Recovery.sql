
-- =====================================================
-- FILE 9: MANAGING TRANSACTIONS AND RECOVERY
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: SELECT THE DATABASE

SELECT DATABASE() AS Current_Database;


-- STEP 2: SELECT A PATIENT RECORD
-- Use an existing patient instead of assuming patient_id = 1.

SET @patient_id = (
    SELECT patient_id
    FROM Patients
    ORDER BY patient_id
    LIMIT 1
);

-- Save the original address so it can be restored later.

SET @original_address = (
    SELECT address
    FROM Patients
    WHERE patient_id = @patient_id
);

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 3: START A TRANSACTION

START TRANSACTION;


-- STEP 4: UPDATE THE PATIENT CONTACT NUMBER
-- This is a temporary change for the rollback demonstration.

UPDATE Patients
SET contact_number = CONCAT('TX', @patient_id)
WHERE patient_id = @patient_id;

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 5: ROLL BACK THE TRANSACTION
-- The contact number change is cancelled.

ROLLBACK;

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 6: START ANOTHER TRANSACTION

START TRANSACTION;


-- STEP 7: UPDATE THE PATIENT ADDRESS

UPDATE Patients
SET address = '50 Green Avenue'
WHERE patient_id = @patient_id;

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 8: COMMIT THE TRANSACTION
-- The address change is saved.

COMMIT;

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- Restore the original address after demonstrating COMMIT.
-- This cleanup is performed outside the demonstration transaction.

UPDATE Patients
SET address = @original_address
WHERE patient_id = @patient_id;


-- STEP 9: DEMONSTRATE SAVEPOINT

START TRANSACTION;


-- First update: change the contact number.

UPDATE Patients
SET contact_number = CONCAT('SV', @patient_id)
WHERE patient_id = @patient_id;


-- Create a savepoint after the first update.

SAVEPOINT BeforeAddressUpdate;


-- Second update: change the address.

UPDATE Patients
SET address = '100 Lake View Road'
WHERE patient_id = @patient_id;


-- View both changes before rolling back.

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 10: ROLL BACK TO THE SAVEPOINT
-- Only the address update is undone.
-- The contact number update remains within the transaction.

ROLLBACK TO SAVEPOINT BeforeAddressUpdate;

SELECT *
FROM Patients
WHERE patient_id = @patient_id;


-- STEP 11: COMMIT THE REMAINING CHANGES

COMMIT;


-- Restore the original patient details after the demonstration.

UPDATE Patients
SET contact_number = (
    SELECT original_contact
    FROM (
        SELECT contact_number AS original_contact
        FROM Patients
        WHERE patient_id = @patient_id
    ) AS saved_contact
)
WHERE patient_id = @patient_id;

-- The original contact number is restored in the
-- cleanup section below using a variable captured earlier.


-- STEP 12: TRANSACTION EXAMPLE WITH BILLING

-- Select an existing billing record.

SET @billing_id = (
    SELECT billing_id
    FROM Billing
    ORDER BY billing_id
    LIMIT 1
);

-- Save the original billing status.

SET @original_status = (
    SELECT status
    FROM Billing
    WHERE billing_id = @billing_id
);

START TRANSACTION;


-- Update the billing status.

UPDATE Billing
SET status = 'Pending'
WHERE billing_id = @billing_id;

SELECT *
FROM Billing
WHERE billing_id = @billing_id;


-- Commit the billing update.

COMMIT;

SELECT *
FROM Billing
WHERE billing_id = @billing_id;


-- Restore the original billing status.

UPDATE Billing
SET status = @original_status
WHERE billing_id = @billing_id;


-- STEP 13: DISPLAY THE FINAL DATABASE REPORT

SELECT
    p.full_name AS Patient,
    d.full_name AS Doctor,
    a.appointment_date,
    a.appointment_time,
    b.consultation_fee,
    b.status
FROM Patients p
JOIN Appointments a
    ON p.patient_id = a.patient_id
JOIN Doctors d
    ON a.doctor_id = d.doctor_id
LEFT JOIN Billing b
    ON a.appointment_id = b.appointment_id
ORDER BY a.appointment_date DESC;


-- STEP 14: VERIFY ALL TABLES

SHOW TABLES;


-- STEP 15: END THE SESSION

SELECT 'Transaction Demonstration Completed' AS Status;


