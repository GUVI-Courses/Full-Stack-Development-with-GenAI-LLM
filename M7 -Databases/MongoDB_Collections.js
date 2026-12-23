
// =====================================================
// FILE 10: CREATING AND MANAGING MONGODB COLLECTIONS
// Database: SunriseClinic
// =====================================================


// STEP 1: SWITCH TO THE DATABASE

use("SunriseClinic");


// STEP 2: CREATE COLLECTIONS IF THEY DO NOT EXIST

const collectionNames = [
    "patients",
    "doctors",
    "appointments",
    "billing"
];

collectionNames.forEach((collectionName) => {
    if (!db.getCollectionNames().includes(collectionName)) {
        db.createCollection(collectionName);
    }
});

// Display all collections

db.getCollectionNames();


// STEP 3: INSERT SAMPLE PATIENTS

db.patients.updateOne(
    { patient_id: 1 },
    {
        $setOnInsert: {
            patient_id: 1,
            full_name: "John Carter",
            age: 35,
            gender: "Male",
            phone: "9876543210",
            city: "Bhubaneswar"
        }
    },
    { upsert: true }
);

db.patients.updateOne(
    { patient_id: 2 },
    {
        $setOnInsert: {
            patient_id: 2,
            full_name: "Lisa Anderson",
            age: 28,
            gender: "Female",
            phone: "9876543211",
            city: "Cuttack"
        }
    },
    { upsert: true }
);

db.patients.updateOne(
    { patient_id: 3 },
    {
        $setOnInsert: {
            patient_id: 3,
            full_name: "Robert Wills",
            age: 40,
            gender: "Male",
            phone: "9876543212",
            city: "Puri"
        }
    },
    { upsert: true }
);

db.patients.find().sort({ patient_id: 1 });


// STEP 4: INSERT DOCTORS

db.doctors.updateOne(
    { doctor_id: 1 },
    {
        $setOnInsert: {
            doctor_id: 1,
            doctor_name: "Dr Emily Chen",
            specialization: "Cardiology",
            experience: 12
        }
    },
    { upsert: true }
);

db.doctors.updateOne(
    { doctor_id: 2 },
    {
        $setOnInsert: {
            doctor_id: 2,
            doctor_name: "Dr Sarah Thompson",
            specialization: "Orthopedics",
            experience: 8
        }
    },
    { upsert: true }
);

db.doctors.updateOne(
    { doctor_id: 3 },
    {
        $setOnInsert: {
            doctor_id: 3,
            doctor_name: "Dr Michael Reyes",
            specialization: "Pediatrics",
            experience: 15
        }
    },
    { upsert: true }
);

db.doctors.find().sort({ doctor_id: 1 });


// STEP 5: INSERT APPOINTMENTS

db.appointments.updateOne(
    { appointment_id: 1 },
    {
        $setOnInsert: {
            appointment_id: 1,
            patient_id: 1,
            doctor_id: 1,
            appointment_date: "2026-07-15",
            status: "Confirmed"
        }
    },
    { upsert: true }
);

db.appointments.updateOne(
    { appointment_id: 2 },
    {
        $setOnInsert: {
            appointment_id: 2,
            patient_id: 2,
            doctor_id: 2,
            appointment_date: "2026-07-16",
            status: "Completed"
        }
    },
    { upsert: true }
);

db.appointments.updateOne(
    { appointment_id: 3 },
    {
        $setOnInsert: {
            appointment_id: 3,
            patient_id: 3,
            doctor_id: 3,
            appointment_date: "2026-07-17",
            status: "Pending"
        }
    },
    { upsert: true }
);

db.appointments.find().sort({ appointment_id: 1 });


// STEP 6: INSERT BILLING RECORDS

db.billing.updateOne(
    { bill_id: 1 },
    {
        $setOnInsert: {
            bill_id: 1,
            appointment_id: 1,
            amount: 800,
            payment: "Paid"
        }
    },
    { upsert: true }
);

db.billing.updateOne(
    { bill_id: 2 },
    {
        $setOnInsert: {
            bill_id: 2,
            appointment_id: 2,
            amount: 1200,
            payment: "Paid"
        }
    },
    { upsert: true }
);

db.billing.updateOne(
    { bill_id: 3 },
    {
        $setOnInsert: {
            bill_id: 3,
            appointment_id: 3,
            amount: 650,
            payment: "Pending"
        }
    },
    { upsert: true }
);

db.billing.find().sort({ bill_id: 1 });


// STEP 7: COUNT DOCUMENTS IN EACH COLLECTION

db.patients.countDocuments();

db.doctors.countDocuments();

db.appointments.countDocuments();

db.billing.countDocuments();


// STEP 8: LIST ALL COLLECTIONS AGAIN

db.getCollectionNames();


// STEP 9: DISPLAY COMPLETE DATA

db.patients.find();

db.doctors.find();

db.appointments.find();

db.billing.find();


