const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const pool = require('./db');
const { encryptPassword, comparePassword, signToken } = require('./auth');
const { reportRequest, validateCredentials, authToken } = require('./middlewares');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(reportRequest);

// Routes

// POST /usuarios: Register a new user
app.post('/usuarios', validateCredentials, async (req, res) => {
    try {
        const { email, password, rol, lenguage } = req.body;
        const hashedPassword = await encryptPassword(password);
        
        const query = 'INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4) RETURNING *';
        const values = [email, hashedPassword, rol, lenguage];
        
        const { rows } = await pool.query(query, values);
        res.status(201).json({ message: 'User created successfully', user: rows[0] });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /login: Authenticate user and return JWT
app.post('/login', validateCredentials, async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const query = 'SELECT * FROM usuarios WHERE email = $1';
        const { rows } = await pool.query(query, [email]);
        
        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = rows[0];
        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = signToken({ email: user.email });
        res.json({ token });
    } catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /usuarios: Get authenticated user profile
app.get('/usuarios', authToken, async (req, res) => {
    try {
        const { email } = req.user;
        
        const query = 'SELECT email, rol, lenguage FROM usuarios WHERE email = $1';
        const { rows } = await pool.query(query, [email]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json([rows[0]]); // The client expects an array of user objects based on the requirement "devuelva el registro del usuario" but often frontend expects an array or specific object. The requirement says "Obtenga y devuelva el registro del usuario". React app usually expects certain format.
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
