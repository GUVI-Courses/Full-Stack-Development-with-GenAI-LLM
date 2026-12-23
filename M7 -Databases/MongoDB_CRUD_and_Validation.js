
// =====================================================
// FILE 11: MONGODB DOCUMENTS, CRUD AND VALIDATION
// Database: SunriseClinic
// =====================================================


// STEP 1: SWITCH TO THE DATABASE

use("SunriseClinic");


// STEP 2: VIEW ALL PATIENTS

db.patients.find();


// STEP 3: FIND ONE SPECIFIC PATIENT

db.patients.findOne({ patient_id: 1 });


// STEP 4: QUERY PATIENTS BY CITY

db.patients.find({ city: "Bhubaneswar" });


// STEP 5: QUERY PATIENTS BY GENDER

db.patients.find({ gender: "Female" });


// STEP 6: QUERY USING A COMPARISON OPERATOR

db.patients.find({ age: { $gt: 30 } });


// STEP 7: SORT PATIENTS ALPHABETICALLY

db.patients.find().sort({ full_name: 1 });


// STEP 8: SORT PATIENTS BY AGE (DESCENDING)

db.patients.find().sort({ age: -1 });


// STEP 9: LIMIT THE NUMBER OF RESULTS

db.patients.find().limit(3);


// STEP 10: COMBINE A FILTER WITH A LIMIT

db.patients.find({ city: "Bhubaneswar" }).limit(2);


// STEP 11: INSERT A NEW PATIENT
// Insert only if patient_id 6 does not already exist.

db.patients.updateOne(
    { patient_id: 6 },
    {
        $setOnInsert: {
            patient_id: 6,
            full_name: "Farah Khan",
            age: 27,
            gender: "Female",
            phone: "9876543215",
            city: "Delhi"
        }
    },
    { upsert: true }
);

db.patients.find({ patient_id: 6 });


// STEP 12: UPDATE SPECIFIC FIELDS IN A DOCUMENT

db.patients.updateOne(
    { patient_id: 6 },
    {
        $set: {
            phone: "9999999999",
            city: "Mumbai"
        }
    }
);

db.patients.find({ patient_id: 6 });


// STEP 13: UPDATE MULTIPLE DOCUMENTS AT ONCE

db.patients.updateMany(
    { gender: "Female" },
    { $set: { status: "Active" } }
);

db.patients.find({ gender: "Female" });


// STEP 14: REPLACE AN ENTIRE DOCUMENT

db.patients.replaceOne(
    { patient_id: 6 },
    {
        patient_id: 6,
        full_name: "Farah Khan",
        age: 28,
        gender: "Female",
        phone: "8888888888",
        city: "Mumbai",
        status: "Active"
    }
);

db.patients.find({ patient_id: 6 });


// STEP 15: DELETE A SINGLE DOCUMENT

db.patients.deleteOne({ patient_id: 6 });

db.patients.find();


// STEP 16: RE-INSERT THE PATIENT FOR THE NEXT DEMONSTRATION

db.patients.updateOne(
    { patient_id: 6 },
    {
        $setOnInsert: {
            patient_id: 6,
            full_name: "Farah Khan",
            age: 28,
            gender: "Female",
            phone: "8888888888",
            city: "Mumbai",
            status: "Active"
        }
    },
    { upsert: true }
);

db.patients.find({ patient_id: 6 });


// STEP 17: DELETE MULTIPLE DOCUMENTS AT ONCE
// This removes all patients marked as Active,
// including female patients updated in Step 13.

db.patients.deleteMany({ status: "Active" });

db.patients.find();


// STEP 18: CREATE A COLLECTION WITH SCHEMA VALIDATION
// Avoid creating the collection again if it already exists.

if (!db.getCollectionNames().includes("validatedPatients")) {
    db.createCollection("validatedPatients", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["patient_id", "full_name", "phone"],
                properties: {
                    patient_id: {
                        bsonType: "int"
                    },
                    full_name: {
                        bsonType: "string"
                    },
                    phone: {
                        bsonType: "string"
                    }
                }
            }
        }
    });
}


// STEP 19: INSERT A VALID DOCUMENT
// NumberInt() ensures patient_id is stored as BSON int.

db.validatedPatients.updateOne(
    { patient_id: NumberInt(1) },
    {
        $setOnInsert: {
            patient_id: NumberInt(1),
            full_name: "John Carter",
            phone: "9999999999"
        }
    },
    { upsert: true }
);

db.validatedPatients.find();


// STEP 20: ATTEMPT TO INSERT AN INVALID DOCUMENT
// Expected result: MongoDB rejects this document
// because the required phone field is missing.

try {
    db.validatedPatients.insertOne({
        patient_id: NumberInt(2),
        full_name: "Invalid Patient"
    });
} catch (error) {
    print("Expected validation error: " + error.message);
}


// STEP 21: CONFIRM THE VALIDATION RESULT

db.validatedPatients.countDocuments();


// STEP 22: COUNT DOCUMENTS ACROSS ALL COLLECTIONS

db.patients.countDocuments();

db.doctors.countDocuments();

db.appointments.countDocuments();

db.billing.countDocuments();


// STEP 23: FINAL VERIFICATION OF ALL COLLECTIONS

db.patients.find();

db.doctors.find();

db.appointments.find();

db.billing.find();

db.validatedPatients.find();

