const fs = require("fs");
const path = require("path");

const message = process.argv.slice(2).join(" ").trim();

if (!message) {
  console.log('Please enter a note. Example: node logger.js "Call Sam"');
  process.exitCode = 1;
} else {
  const timestamp = new Date().toISOString();
  const note = `[${timestamp}] ${message}\n`;
  const notesFile = path.join(__dirname, "notes.txt");

  fs.appendFile(notesFile, note, "utf8", (error) => {
    if (error) {
      console.error("Could not save the note:", error.message);
      process.exitCode = 1;
      return;
    }

    console.log("Note saved.");
  });
}
