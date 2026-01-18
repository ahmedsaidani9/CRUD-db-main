const { MongoClient, ObjectId } = require("mongodb");

// Replace with your Atlas connection string
const uri = "mongodb+srv://medSahraoui:Mohamed54104513@cluster0.82lsgdp.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("contact"); // Database
    const collection = db.collection("contactlist"); // Collection

    // Insert documents
    await collection.insertMany([
      { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
      { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
      { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
      { lastName: "Alex", firstName: "brown", age: 4 },
      { lastName: "Denzel", firstName: "Washington", age: 3 }
    ]);
    console.log("✅ Documents inserted.");

    // Display all contacts
    const allContacts = await collection.find().toArray();
    console.log("\nAll contacts:");
    console.log(allContacts);

    // Display one contact by ID (replace with actual _id)
    const oneContact = await collection.findOne({ _id: allContacts[1]._id });
    console.log("\nOne contact by ID:");
    console.log(oneContact);

    // Display contacts with age > 18
    const ageOver18 = await collection.find({ age: { $gt: 18 } }).toArray();
    console.log("\nContacts with age > 18:");
    console.log(ageOver18);

    // Display contacts with age > 18 and name containing "ah" (regex)
    const regexContacts = await collection.find({
      age: { $gt: 18 },
      $or: [
        { firstName: { $regex: "ah", $options: "i" } },
        { lastName: { $regex: "ah", $options: "i" } }
      ]
    }).toArray();
    console.log('\nContacts with age > 18 and name containing "ah":');
    console.log(regexContacts);

    // Update Kefi Seif → Kefi Anis
    await collection.updateOne(
      { lastName: "Kefi", firstName: "Seif" },
      { $set: { firstName: "Anis" } }
    );
    console.log("\n✅ Updated Kefi's first name.");

    // Delete contacts aged under 5
    await collection.deleteMany({ age: { $lt: 5 } });
    console.log("\n✅ Deleted contacts under age 5.");

    // Display final contacts
    const finalContacts = await collection.find().toArray();
    console.log("\nFinal contacts:");
    console.log(finalContacts);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();
