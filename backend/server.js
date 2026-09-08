import dotenv from "dotenv";
dotenv.config({ quiet: true });

import app from "./src/app.js";
import connectDB from "./src/config/db.js";

const PORT = process.env.PORT;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server läuft auf port ${PORT}`));
  })
  .catch((err) => {
    console.error("Fehler bei der MongoDB-verbindung:", err);
    process.exit(1);
  });
