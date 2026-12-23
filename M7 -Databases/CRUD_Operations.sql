
-- =====================================================
-- FILE 5: PERFORMING COMPLETE CRUD OPERATIONS IN MYSQL
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- =====================================================
-- CREATE OPERATIONS
-- =====================================================

-- STEP 1: REGISTER A NEW PATIENT

INSERT INTO Patients (
    full_name,
    contact_number,
    date_of_birth,
    address,
    emergency_contact_name,
    emergency_contact_relation,
    emergency_contact_number
)
SELECT
    'Priya Nair',
    '555-220-7788',
    '1990-06-15',
    '14 Oakwood Street, Springfield',
    'Rajesh Nair',
    'Husband',
    '555-220-7799'
WHERE NOT EXISTS (
    SELECT 1
    FROM Patients
    WHERE full_name = 'Priya Nair'
);

-- Retrieve Priya's actual patient ID
SET @priya_id = (
    SELECT patient_id
    FROM Patients
    WHERE full_name = 'Priya Nair'
    ORDER BY patient_id
    LIMIT 1
);


-- STEP 2: VERIFY THE PATIENT

SELECT *
FROM Patients
WHERE patient_id = @priya_id;


-- STEP 3: BOOK AN APPOINTMENT FOR PRIYA

INSERT INTO Appointments (
    patient_id,
    doctor_id,
    appointment_date,
    appointment_time
)
SELECT
    @priya_id,
    d.doctor_id,
    '2026-07-20',
    '11:30:00'
FROM Doctors d
WHERE d.full_name = 'Dr. Emily Chen'
AND NOT EXISTS (
    SELECT 1
    FROM Appointments a
    WHERE a.patient_id = @priya_id
      AND a.doctor_id = d.doctor_id
      AND a.appointment_date = '2026-07-20'
      AND a.appointment_time = '11:30:00'
);

-- Store Priya's appointment ID
SET @priya_appointment_id = (
    SELECT appointment_id
    FROM Appointments
    WHERE patient_id = @priya_id
      AND appointment_date = '2026-07-20'
      AND appointment_time = '11:30:00'
    ORDER BY appointment_id
    LIMIT 1
);

-- Verify the appointment
SELECT *
FROM Appointments
WHERE appointment_id = @priya_appointment_id;


-- STEP 4: INSERT MULTIPLE PATIENTS

INSERT INTO Patients (
    full_name,
    contact_number,
    date_of_birth,
    address
)
SELECT
    'Karan Verma',
    '555-330-1122',
    '1985-02-10',
    '5 Pine Street, Springfield'
WHERE NOT EXISTS (
    SELECT 1 FROM Patients
    WHERE full_name = 'Karan Verma'
);

INSERT INTO Patients (
    full_name,
    contact_number,
    date_of_birth,
    address
)
SELECT
    'Sneha Rao',
    '555-441-3344',
    '1998-09-25',
    '77 Elm Avenue, Springfield'
WHERE NOT EXISTS (
    SELECT 1 FROM Patients
    WHERE full_name = 'Sneha Rao'
);

-- Verify inserted patients
SELECT *
FROM Patients
WHERE full_name IN ('Karan Verma', 'Sneha Rao');


-- =====================================================
-- READ OPERATIONS
-- =====================================================

-- STEP 5: VIEW ALL PATIENTS

SELECT *
FROM Patients;


-- STEP 6: DISPLAY SELECTED COLUMNS

SELECT
    full_name,
    contact_number
FROM Patients;


-- STEP 7: SEARCH FOR ONE PATIENT

SELECT *
FROM Patients
WHERE full_name = 'Priya Nair';


-- STEP 8: FIND APPOINTMENTS ON A PARTICULAR DATE

SELECT *
FROM Appointments
WHERE appointment_date = '2026-07-20';


-- STEP 9: SEARCH USING LIKE

SELECT *
FROM Patients
WHERE full_name LIKE 'S%';


-- STEP 10: SORT APPOINTMENTS

SELECT *
FROM Appointments
ORDER BY appointment_date DESC;


-- STEP 11: DISPLAY THE FIRST FIVE APPOINTMENTS

SELECT *
FROM Appointments
ORDER BY appointment_date ASC
LIMIT 5;


-- =====================================================
-- UPDATE OPERATIONS
-- =====================================================

-- STEP 12: UPDATE PATIENT ADDRESS

UPDATE Patients
SET address = '30 Willow Court, Springfield'
WHERE patient_id = @priya_id;

-- Verify
SELECT *
FROM Patients
WHERE patient_id = @priya_id;


-- STEP 13: UPDATE APPOINTMENT TIME

UPDATE Appointments
SET appointment_time = '12:00:00'
WHERE appointment_id = @priya_appointment_id;

-- Verify
SELECT *
FROM Appointments
WHERE appointment_id = @priya_appointment_id;


-- STEP 14: MARK AN EXISTING BILL AS PAID

SET @target_billing_id = (
    SELECT billing_id
    FROM Billing
    ORDER BY billing_id
    LIMIT 1
);

UPDATE Billing
SET status = 'Paid',
    payment_method = 'Cash'
WHERE billing_id = @target_billing_id;

-- Verify
SELECT *
FROM Billing
WHERE billing_id = @target_billing_id;


-- STEP 15: UPDATE DOCTOR CONSULTATION TIMINGS

UPDATE Doctors
SET consultation_timings = 'Mon-Fri, 9:00 AM - 1:00 PM'
WHERE full_name = 'Dr. Emily Chen';

-- Verify
SELECT *
FROM Doctors
WHERE full_name = 'Dr. Emily Chen';


-- =====================================================
-- DELETE OPERATIONS
-- =====================================================

-- STEP 16: CREATE A SEPARATE PATIENT FOR DELETE DEMONSTRATION

INSERT INTO Patients (
    full_name,
    contact_number,
    date_of_birth,
    address
)
SELECT
    'CRUD Delete Demo Patient',
    '555-990-1122',
    '1995-05-10',
    '10 Demo Street, Springfield'
WHERE NOT EXISTS (
    SELECT 1
    FROM Patients
    WHERE full_name = 'CRUD Delete Demo Patient'
);

SET @delete_patient_id = (
    SELECT patient_id
    FROM Patients
    WHERE full_name = 'CRUD Delete Demo Patient'
    ORDER BY patient_id
    LIMIT 1
);


-- STEP 17: BOOK AN APPOINTMENT FOR DELETE DEMONSTRATION

INSERT INTO Appointments (
    patient_id,
    doctor_id,
    appointment_date,
    appointment_time
)
SELECT
    @delete_patient_id,
    doctor_id,
    '2026-07-22',
    '10:00:00'
FROM Doctors
WHERE full_name = 'Dr. Emily Chen'
AND NOT EXISTS (
    SELECT 1
    FROM Appointments
    WHERE patient_id = @delete_patient_id
      AND appointment_date = '2026-07-22'
      AND appointment_time = '10:00:00'
);

-- Verify the appointment
SELECT *
FROM Appointments
WHERE patient_id = @delete_patient_id;


-- STEP 18: DELETE THE DEMONSTRATION APPOINTMENT

DELETE FROM Appointments
WHERE patient_id = @delete_patient_id
  AND appointment_date = '2026-07-22'
  AND appointment_time = '10:00:00'
  AND NOT EXISTS (
      SELECT 1
      FROM Billing b
      WHERE b.appointment_id = Appointments.appointment_id
  )
  AND NOT EXISTS (
      SELECT 1
      FROM Consultations c
      WHERE c.appointment_id = Appointments.appointment_id
  );

-- Verify deletion
SELECT *
FROM Appointments
WHERE patient_id = @delete_patient_id;


-- STEP 19: CHECK PATIENT DEPENDENCIES

SELECT *
FROM Appointments
WHERE patient_id = @delete_patient_id;


-- STEP 20: DELETE THE DEMONSTRATION PATIENT

DELETE FROM Patients
WHERE patient_id = @delete_patient_id
AND NOT EXISTS (
    SELECT 1
    FROM Appointments
    WHERE patient_id = @delete_patient_id
);

-- Verify deletion
SELECT *
FROM Patients
WHERE patient_id = @delete_patient_id;


-- STEP 21: FIND OLD APPOINTMENTS THAT CAN BE DELETED

SELECT *
FROM Appointments a
WHERE a.appointment_date < DATE_SUB(CURDATE(), INTERVAL 1 YEAR)
AND NOT EXISTS (
    SELECT 1
    FROM Billing b
    WHERE b.appointment_id = a.appointment_id
)
AND NOT EXISTS (
    SELECT 1
    FROM Consultations c
    WHERE c.appointment_id = a.appointment_id
);


-- Delete only old appointments without dependent records
DELETE FROM Appointments
WHERE appointment_date < DATE_SUB(CURDATE(), INTERVAL 1 YEAR)
AND NOT EXISTS (
    SELECT 1
    FROM Billing b
    WHERE b.appointment_id = Appointments.appointment_id
)
AND NOT EXISTS (
    SELECT 1
    FROM Consultations c
    WHERE c.appointment_id = Appointments.appointment_id
);


-- =====================================================
-- COMPLETE PATIENT VISIT WORKFLOW
-- =====================================================

-- STEP 22: REGISTER FARAH KHAN

INSERT INTO Patients (
    full_name,
    contact_number,
    date_of_birth,
    address
)
SELECT
    'Farah Khan',
    '555-550-2233',
    '1993-04-18',
    '18 Birch Lane, Springfield'
WHERE NOT EXISTS (
    SELECT 1
    FROM Patients
    WHERE full_name = 'Farah Khan'
);

-- Verify
SELECT *
FROM Patients
WHERE full_name = 'Farah Khan';


-- STEP 23: FIND FARAH'S PATIENT ID

SET @farah_id = (
    SELECT patient_id
    FROM Patients
    WHERE full_name = 'Farah Khan'
    ORDER BY patient_id
    LIMIT 1
);

SELECT
    patient_id,
    full_name
FROM Patients
WHERE patient_id = @farah_id;


-- STEP 24: BOOK FARAH'S APPOINTMENT

INSERT INTO Appointments (
    patient_id,
    doctor_id,
    appointment_date,
    appointment_time
)
SELECT
    @farah_id,
    d.doctor_id,
    '2026-07-21',
    '10:00:00'
FROM Doctors d
WHERE d.full_name = 'Dr. Sarah Thompson'
AND NOT EXISTS (
    SELECT 1
    FROM Appointments a
    WHERE a.patient_id = @farah_id
      AND a.doctor_id = d.doctor_id
      AND a.appointment_date = '2026-07-21'
      AND a.appointment_time = '10:00:00'
);


-- STEP 25: SHOW FARAH'S APPOINTMENT WITH DOCTOR NAME

SELECT
    p.full_name AS patient,
    d.full_name AS doctor,
    a.appointment_date,
    a.appointment_time
FROM Appointments a
JOIN Patients p
    ON p.patient_id = a.patient_id
JOIN Doctors d
    ON d.doctor_id = a.doctor_id
WHERE p.patient_id = @farah_id;


-- STEP 26: FIND FARAH'S APPOINTMENT ID

SELECT appointment_id
FROM Appointments
WHERE patient_id = @farah_id
ORDER BY appointment_id;


-- =====================================================
-- FINAL VERIFICATION
-- =====================================================

SELECT * FROM Patients;

SELECT * FROM Doctors;

SELECT * FROM Appointments;

SELECT * FROM Billing;
