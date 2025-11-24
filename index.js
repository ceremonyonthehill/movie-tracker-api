const express = require('express');
const knex = require('knex');
const knexConfig = require('./knexfile')

const app = express();
const db = knex(knexConfig.development);

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'movie tracker api is running!!'})
})

app.get('/movies', async (req, res) => {
try {
    const movies = await db('movies').select('*');
    res.json(movies);
}catch (err){
res.status(400).json({ error: err.message })
}
})

app.post('/movies', async (req, res) => {
    try{
        const { title, director, year, genre, description } = req.body;
        if(!title){
            return res.status(400).json({error: 'title is required'})
        }

        const [newMovie] = await db('movies')
        .insert({ title, director, year, genre, description})
        .returning('*')

        res.status(201).json(newMovie);
    } catch (err){
        res.status(400).json({error: err.message})
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Movie Tracker API running on http://localhost:${PORT}`)
})