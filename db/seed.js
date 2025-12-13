import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createFolder } from "./queries/folders.js";
import { createFile } from "./queries/files.js";

await db.connect();
await seed();
await db.end();

async function seed() {
  const folders = [];

  for (let i = 0; i < 3; i++) {
    const name = faker.lorem.word();
    const folder = await createFolder({ name });
    folders.push(folder);
  }

  for (const folder of folders) {
    for (let j = 0; j < 5; j++) {
      const name = faker.lorem.word();
      const size = faker.number.int({ min: 1, max: 100 });

      await createFile({ name, size, folder_id: folder.id });
    }
  }

  console.log("database seeded successfully");
}
