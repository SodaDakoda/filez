import express from "express";
import { getFiles, createFile } from "./db/queries/files.js";
import { getFolders, getFolderById } from "./db/queries/folders.js";

const app = express();

app.use(express.json());

app.get("/files", async (req, res, next) => {
  try {
    const files = await getFiles();
    res.send(files);
  } catch (err) {
    next(err);
  }
});

app.get("/folders", async (req, res, next) => {
  try {
    const folders = await getFolders();
    res.send(folders);
  } catch (err) {
    next(err);
  }
});

app.get("/folders/:id", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found");
    }

    res.send(folder);
  } catch (err) {
    next(err);
  }
});

app.post("/folders/:id/files", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found");
    }

    if (!req.body) {
      return res.status(400).send("Request body required");
    }

    const { name, size } = req.body;

    if (!name || !size) {
      return res.status(400).send("Missing required fields");
    }

    const file = await createFile({
      name,
      size,
      folder_id: folder.id,
    });

    res.status(201).send(file);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Internal Server Error");
});

export default app;
