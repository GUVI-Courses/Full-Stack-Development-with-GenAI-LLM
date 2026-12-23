
-- =====================================================
-- FILE 3: EXPLORING DATABASE DESIGN THROUGH
-- REAL BUSINESS SCENARIOS
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: UPDATE PATIENT CONTACT

-- View John Carter's existing record
SELECT *
FROM Patients
WHERE full_name = 'John Carter';

-- Update his contact number
UPDATE Patients
SET contact_number = '555-201-9900'
WHERE full_name = 'John Carter';

-- Verify the update
SELECT *
FROM Patients
WHERE full_name = 'John Carter';


-- STEP 2: ENSURE A BILLING RECORD EXISTS

-- If Billing is empty, create a sample bill
INSERT INTO Billing
(appointment_id, consultation_fee, payment_method, status)
SELECT
    a.appointment_id,
    500.00,
    'Cash',
    'Pending'
FROM Appointments a
WHERE NOT EXISTS (
    SELECT 1 FROM Billing
)
ORDER BY a.appointment_id
LIMIT 1;

-- Select an existing billing record
SET @target_billing_id = (
    SELECT billing_id
    FROM Billing
    ORDER BY billing_id
    LIMIT 1
);

-- View the selected billing record
SELECT *
FROM Billing
WHERE billing_id = @target_billing_id;

-- Update its payment status
UPDATE Billing
SET status = 'Paid',
    payment_method = 'Card'
WHERE billing_id = @target_billing_id;

-- Verify the update
SELECT *
FROM Billing
WHERE billing_id = @target_billing_id;


-- STEP 3: DOCTOR-WISE APPOINTMENT REPORT

SELECT
    p.full_name AS patient_name,
    a.appointment_date,
    a.appointment_time
FROM Appointments a
JOIN Patients p
    ON a.patient_id = p.patient_id
JOIN Doctors d
    ON a.doctor_id = d.doctor_id
WHERE d.full_name = 'Dr. Emily Chen';


-- STEP 4: CALCULATE TOTAL REVENUE

SELECT
    COALESCE(SUM(consultation_fee), 0) AS total_revenue
FROM Billing
WHERE status = 'Paid';


-- STEP 5: APPOINTMENT COUNT PER DOCTOR

SELECT
    d.full_name,
    COUNT(a.appointment_id) AS total_appointments
FROM Doctors d
LEFT JOIN Appointments a
    ON d.doctor_id = a.doctor_id
GROUP BY d.doctor_id, d.full_name
ORDER BY total_appointments DESC;


-- STEP 6: DISPLAY PENDING PAYMENTS

SELECT
    p.full_name,
    b.consultation_fee,
    b.status
FROM Billing b
JOIN Appointments a
    ON b.appointment_id = a.appointment_id
JOIN Patients p
    ON a.patient_id = p.patient_id
WHERE b.status = 'Pending';


-- STEP 7: ADD UNIQUE CONSTRAINT IF SAFE

-- First check for duplicate contact numbers
SELECT
    contact_number,
    COUNT(*) AS duplicate_count
FROM Patients
GROUP BY contact_number
HAVING COUNT(*) > 1;

-- Add the constraint only if it does not already exist
-- and there are no duplicate contact numbers.

SET @duplicate_contacts = (
    SELECT COUNT(*)
    FROM (
        SELECT contact_number
        FROM Patients
        GROUP BY contact_number
        HAVING COUNT(*) > 1
    ) AS duplicates_found
);

SET @unique_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'SunriseClinic'
      AND TABLE_NAME = 'Patients'
      AND CONSTRAINT_NAME = 'unique_contact'
      AND CONSTRAINT_TYPE = 'UNIQUE'
);

SET @sql = IF(
    @unique_exists > 0,
    'SELECT "UNIQUE constraint already exists" AS Message',
    IF(
        @duplicate_contacts = 0,
        'ALTER TABLE Patients
         ADD CONSTRAINT unique_contact UNIQUE(contact_number)',
        'SELECT "UNIQUE constraint skipped: duplicate contacts exist" AS Message'
    )
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- STEP 8: ADD CHECK CONSTRAINT IF MISSING

SET @check_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = 'SunriseClinic'
      AND TABLE_NAME = 'Billing'
      AND CONSTRAINT_NAME = 'chk_status'
      AND CONSTRAINT_TYPE = 'CHECK'
);

SET @sql = IF(
    @check_exists = 0,
    'ALTER TABLE Billing
     ADD CONSTRAINT chk_status
     CHECK(status IN (''Paid'', ''Pending''))',
    'SELECT "CHECK constraint already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- STEP 9: CREATE INDEX IF MISSING

SET @index_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = 'SunriseClinic'
      AND TABLE_NAME = 'Patients'
      AND INDEX_NAME = 'idx_patient_name'
);

SET @sql = IF(
    @index_exists = 0,
    'CREATE INDEX idx_patient_name ON Patients(full_name)',
    'SELECT "Patient name index already exists" AS Message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Verify indexes
SHOW INDEX FROM Patients;


-- STEP 10: CREATE OR REPLACE VIEW

CREATE OR REPLACE VIEW PendingPayments AS
SELECT
    p.full_name,
    b.consultation_fee,
    b.status
FROM Billing b
JOIN Appointments a
    ON b.appointment_id = a.appointment_id
JOIN Patients p
    ON a.patient_id = p.patient_id
WHERE b.status = 'Pending';

-- Display the view
SELECT *
FROM PendingPayments;


-- FINAL VERIFICATION

SELECT * FROM Patients;

SELECT * FROM Billing;

SELECT * FROM PendingPayments;
