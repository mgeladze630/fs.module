const fs = require("fs");

//  Hello World
fs.writeFile("greet.txt", "Hello, Node.js!", (err) => {
    if (err) throw err;
    console.log("greet.txt created");
});

//  Read & Log
fs.readFile("greet.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Content:", data);
});

//  Check Existence
fs.access("data.json", fs.constants.F_OK, (err) => {
    if (err) console.log("data.json does NOT exist");
    else console.log("data.json exists");
});

//  Append Data
const date = new Date().toString();
fs.appendFile("log.txt", date + "\n", (err) => {
    if (err) throw err;
    console.log("Date added to log.txt");
});

//  Rename File
fs.rename("old_name.txt", "new_name.txt", (err) => {
    if (err) console.log("Rename error");
    else console.log("File renamed");
});

// Delete File
fs.unlink("temp.txt", (err) => {
    if (err) console.log("temp.txt not found");
    else console.log("temp.txt deleted");
});

//  Create Folder
fs.mkdir("test_folder", { recursive: true }, (err) => {
    if (err) console.log("Folder may already exist");
    else console.log("test_folder created");
});

// List Files
fs.readdir(".", (err, files) => {
    if (err) throw err;
    console.log("Files in folder:", files);
});

//  Copy File
fs.copyFile("source.txt", "destination.txt", (err) => {
    if (err) console.log("Copy error");
    else console.log("File copied");
});

//  File Info
fs.stat("greet.txt", (err, stats) => {
    if (err) throw err;
    console.log("File size:", stats.size, "bytes");
    console.log("Created:", stats.birthtime);
});

//  Remove Folder
fs.rmdir("test_folder", (err) => {
    if (err) console.log("Folder not empty or not found");
    else console.log("test_folder deleted");
});

// Sync Read
try {
    const syncData = fs.readFileSync("greet.txt", "utf8");
    console.log("Sync read:", syncData);
} catch (err) {
    console.log("Sync read error");
}

// Async Read
fs.readFile("greet.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Async read:", data);
});

//  Write JSON
const obj = { name: "Nika", age: 16, country: "Georgia" };
fs.writeFile("data.json", JSON.stringify(obj, null, 2), (err) => {
    if (err) throw err;
    console.log("JSON file created");
});

// Read JSON
fs.readFile("data.json", "utf8", (err, data) => {
    if (err) throw err;
    const user = JSON.parse(data);
    console.log("Name from JSON:", user.name);
});

// Recursive Mkdir
fs.mkdir("logs/2026/march", { recursive: true }, (err) => {
    if (err) throw err;
    console.log("Nested folders created");
});