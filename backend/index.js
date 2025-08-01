const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const PORT = 2000;

app.use(express.json());
app.use(cors());

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',         // use your MySQL password
  database: 'tickettrack'
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL');
});


/// Route 1: GET all buyers
// http://localhost:2000/
app.get('/buyers', (req, res) => {
  db.query('SELECT * FROM buyers', (err, results) => {
    if (err) {
      console.error('Error retrieving buyers:', err);
      return res.status(500).json({ error: 'Failed to retrieve buyers' });
    }
    res.status(200).json(results);
  });
});

// Route 2: GET buyer by first or last name (case-insensitive)
// http://localhost:2000/:name
app.get('/:name', (req, res) => {
  const name = req.params.name;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const sql = `
    SELECT * FROM buyers 
    WHERE LOWER(first_name) LIKE LOWER(?) 
       OR LOWER(last_name) LIKE LOWER(?)
  `;
  const wildcard = `%${name}%`;

  db.query(sql, [wildcard, wildcard], (err, results) => {
    if (err) {
      console.error('Error searching buyer:', err);
      return res.status(500).json({ error: 'Database error searching for buyer' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'No buyer found matching the name' });
    }

    res.status(200).json(results);
  });
});

// Route 3: POST new buyer
// http://localhost:2000/:name
app.post('/:name', (req, res) => {
  const first_name = req.params.name;
  const { last_name, email, phone, number_of_tickets } = req.body;

  if (!first_name || !last_name || !email || !phone || !number_of_tickets) {
    return res.status(400).json({ error: 'All buyer details are required' });
  }

  const sql = `
    INSERT INTO buyers (first_name, last_name, email, phone, number_of_tickets)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [first_name, last_name, email, phone, number_of_tickets], (err, result) => {
    if (err) {
      console.error('Error inserting buyer:', err);
      return res.status(500).json({ error: 'Failed to add buyer' });
    }

    res.status(201).json({
      buyer_id: result.insertId,
      first_name,
      last_name,
      email,
      phone,
      number_of_tickets
    });
  });
});

// Route 4: PUT update buyer by ID
// http://localhost:2000/:id
app.put('/buyers/:id', (req, res) => {
  const id = req.params.id;
  const { first_name, last_name, email, phone, number_of_tickets } = req.body;

  if (!id || !first_name || !last_name || !email || !phone || !number_of_tickets) {
    return res.status(400).json({ error: 'All fields are required to update buyer' });
  }

  const sql = `
    UPDATE buyers 
    SET first_name = ?, last_name = ?, email = ?, phone = ?, number_of_tickets = ? 
    WHERE buyer_id = ?
  `;

  db.query(sql, [first_name, last_name, email, phone, number_of_tickets, id], (err, result) => {
    if (err) {
      console.error('Error updating buyer:', err);
      return res.status(500).json({ error: 'Failed to update buyer' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No buyer found with the specified ID' });
    }

    res.status(200).json({ message: 'Buyer updated successfully' });
  });
});

// Route 5: DELETE buyer by ID
// http://localhost:2000/:id
app.delete('/buyers/:id', (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ error: 'Buyer ID is required for deletion' });
  }

  db.query('DELETE FROM buyers WHERE buyer_id = ?', [id], (err, result) => {
    if (err) {
      console.error('Error deleting buyer:', err);
      return res.status(500).json({ error: 'Failed to delete buyer' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No buyer found to delete with that ID' });
    }

    res.status(200).json({ message: 'Buyer deleted successfully' });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
