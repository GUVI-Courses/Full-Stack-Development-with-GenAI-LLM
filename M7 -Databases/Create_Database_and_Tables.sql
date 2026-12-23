CREATE DATABASE IF NOT EXISTS SunriseClinic;

USE SunriseClinic;

-- Patients table
CREATE TABLE Patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    contact_number VARCHAR(15) NOT NULL,
    date_of_birth DATE NOT NULL,
    address VARCHAR(200),
    emergency_contact_name VARCHAR(100),
    emergency_contact_relation VARCHAR(50),
    emergency_contact_number VARCHAR(15)
);

DESCRIBE Patients;

-- Doctors table
CREATE TABLE Doctors (
    doctor_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    specialization VARCHAR(50),
    contact_number VARCHAR(15),
    consultation_timings VARCHAR(100)
);

DESCRIBE Doctors;

-- Appointments table
CREATE TABLE Appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    doctor_id INT,
    appointment_date DATE,
    appointment_time TIME,
    FOREIGN KEY (patient_id)
        REFERENCES Patients(patient_id),
    FOREIGN KEY (doctor_id)
        REFERENCES Doctors(doctor_id)
);

DESCRIBE Appointments;

-- Consultations table
CREATE TABLE Consultations (
    consultation_id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT,
    symptoms VARCHAR(255),
    diagnosis_notes VARCHAR(255),
    follow_up_recommendation VARCHAR(255),
    FOREIGN KEY (appointment_id)
        REFERENCES Appointments(appointment_id)
);

DESCRIBE Consultations;

-- Prescriptions table
CREATE TABLE Prescriptions (
    prescription_id INT PRIMARY KEY AUTO_INCREMENT,
    consultation_id INT,
    medicine_name VARCHAR(100),
    instructions VARCHAR(255),
    FOREIGN KEY (consultation_id)
        REFERENCES Consultations(consultation_id)
);

DESCRIBE Prescriptions;

-- Billing table
CREATE TABLE Billing (
    billing_id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT,
    consultation_fee DECIMAL(10,2),
    payment_method VARCHAR(50),
    status VARCHAR(20),
    FOREIGN KEY (appointment_id)
        REFERENCES Appointments(appointment_id)
);

DESCRIBE Billing;

-- Display all tables
SHOW TABLES;

-- Display table creation statements
SHOW CREATE TABLE Patients;
SHOW CREATE TABLE Doctors;
SHOW CREATE TABLE Appointments;
SHOW CREATE TABLE Billing;

-- Display all databases
SHOW DATABASES;