import db from "#db/client";

export async function createFolder({ name }) {
  const { rows } = await db.query(
    `
    INSERT INTO folders (name)
    VALUES ($1)
    RETURNING *
    `,
    [name]
  );

  return rows[0];
}

export async function getFolders() {
  const { rows } = await db.query(
    `
        SELECT *
        FROM folders
        ORDER BY id
        
    `
  );

  return rows;
}

export async function getFolderById(id) {
  const { rows } = await db.query(
    `
    SELECT
      folders.*,
      COALESCE(
        json_agg(files.*) FILTER (WHERE files.id IS NOT NULL),
        '[]'
      ) AS files
    FROM folders
    LEFT JOIN files ON files.folder_id = folders.id
    WHERE folders.id = $1
    GROUP BY folders.id
    `,
    [id]
  );

  return rows[0] || null;
}
