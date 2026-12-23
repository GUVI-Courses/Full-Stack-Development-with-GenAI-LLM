
-- =====================================================
-- FILE 6: BUILDING PRACTICAL QUERIES AND REPORTS
-- Database: SunriseClinic
-- =====================================================

USE SunriseClinic;


-- STEP 1: DISPLAY ALL APPOINTMENTS WITH PATIENT
-- AND DOCTOR NAMES

SELECT
    a.appointment_id,
    p.full_name AS Patient,
    d.full_name AS Doctor,
    a.appointment_date,
    a.appointment_time
FROM Appointments a
JOIN Patients p
    ON a.patient_id = p.patient_id
JOIN Doctors d
    ON a.doctor_id = d.doctor_id
ORDER BY a.appointment_date, a.appointment_time;


-- STEP 2: COUNT APPOINTMENTS FOR EACH DOCTOR

SELECT
    d.full_name,
    COUNT(a.appointment_id) AS Total_Appointments
FROM Doctors d
LEFT JOIN Appointments a
    ON d.doctor_id = a.doctor_id
GROUP BY d.doctor_id, d.full_name
ORDER BY Total_Appointments DESC;


-- STEP 3: SHOW ALL PAID BILLS

SELECT *
FROM Billing
WHERE status = 'Paid';


-- STEP 4: CALCULATE TOTAL REVENUE

SELECT
    COALESCE(SUM(consultation_fee), 0) AS Total_Revenue
FROM Billing;


-- STEP 5: FIND APPOINTMENTS AFTER A SPECIFIC DATE

SELECT *
FROM Appointments
WHERE appointment_date >= '2026-07-15'
ORDER BY appointment_date, appointment_time;


-- STEP 6: LIST DOCTORS WITH THEIR SPECIALIZATION

SELECT
    d.full_name,
    s.specialization_name
FROM Doctors d
LEFT JOIN Specializations s
    ON d.specialization_id = s.specialization_id
ORDER BY d.full_name;


-- STEP 7: SHOW PATIENTS WITH APPOINTMENT COUNT

SELECT
    p.full_name,
    COUNT(a.appointment_id) AS Total_Appointments
FROM Patients p
LEFT JOIN Appointments a
    ON p.patient_id = a.patient_id
GROUP BY p.patient_id, p.full_name
ORDER BY Total_Appointments DESC;


-- STEP 8: SHOW REVENUE BY PAYMENT METHOD

SELECT
    payment_method,
    COALESCE(SUM(consultation_fee), 0) AS Revenue
FROM Billing
GROUP BY payment_method
ORDER BY Revenue DESC;


-- STEP 9: DISPLAY THE LATEST APPOINTMENT

SELECT *
FROM Appointments
ORDER BY appointment_date DESC,
         appointment_time DESC,
         appointment_id DESC
LIMIT 1;


-- STEP 10: FINAL COMPREHENSIVE CLINIC REPORT

SELECT
    a.appointment_id,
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


-- =====================================================
-- ADDITIONAL VERIFICATION
-- =====================================================

-- Total number of patients
SELECT COUNT(*) AS Total_Patients
FROM Patients;

-- Total number of doctors
SELECT COUNT(*) AS Total_Doctors
FROM Doctors;

-- Total number of appointments
SELECT COUNT(*) AS Total_Appointments
FROM Appointments;

-- Total number of billing records
SELECT COUNT(*) AS Total_Billing_Records
FROM Billing;
