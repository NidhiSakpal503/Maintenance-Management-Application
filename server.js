const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const app = express();
const port = 5000;

app.use(bodyParser.json());

// Initialize SQLite database
const db = new sqlite3.Database('./maintenance.db');

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS assets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    location TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS maintenance_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    asset_id INTEGER,
    status TEXT,
    scheduled_date TEXT
  )`);
});

// Routes
app.get('/assets', (req, res) => {
  db.all("SELECT * FROM assets", [], (err, rows) => {
    if(err) res.status(500).send(err);
    else res.json(rows);
  });
});

app.post('/assets', (req, res) => {
  const { name, location } = req.body;
  db.run("INSERT INTO assets(name, location) VALUES(?, ?)", [name, location], function(err){
    if(err) res.status(500).send(err);
    else res.json({id: this.lastID, name, location});
  });
});

app.get('/maintenance', (req,res)=>{
  db.all("SELECT * FROM maintenance_requests", [], (err, rows)=>{
    if(err) res.status(500).send(err);
    else res.json(rows);
  });
});

app.post('/maintenance', (req,res)=>{
  const { asset_id, status, scheduled_date } = req.body;
  db.run("INSERT INTO maintenance_requests(asset_id, status, scheduled_date) VALUES(?,?,?)", 
    [asset_id, status, scheduled_date], function(err){
      if(err) res.status(500).send(err);
      else res.json({id:this.lastID, asset_id, status, scheduled_date});
  });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
