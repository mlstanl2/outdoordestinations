
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

initializeApp({
  credential: applicationDefault(),
  projectId: "outdoor-destination-project"
});

const db = getFirestore();

const categories = [
  "national-parks",
  "theme-parks",
  "water-parks",
  "wildlife-parks"
];

async function importParks() {
  try {
    const batch = db.batch();
    let total = 0;

    for (const category of categories) {
      const file = new URL(
        `./firebase-data/${category}.json`,
        import.meta.url
      );

      const data = JSON.parse(readFileSync(file, "utf8"));

      const reference = db
        .collection("parkCategories")
        .doc(category);

      batch.set(reference, data);
      total += data.destinations.length;

      console.log(`Prepared: ${data.name}`);
    }

    await batch.commit();

    console.log("Import completed successfully!");
    console.log(`Total categories: ${categories.length}`);
    console.log(`Total destinations: ${total}`);
  } catch (error) {
    console.error("Import failed:", error.message);
    process.exitCode = 1;
  }
}

importParks();
