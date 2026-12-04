const express = require('express')
const routerCursos = express.Router()
const conexion = require('../db/db.js')

routerCursos.use(express.json())

routerCursos.get('/', (req, res) => {

    conexion.query('SELECT * FROM cursos').then(rows => {
        res.send(rows)
    }).catch(err => {
        console.error(err)
        res.status(500).send('Error en la base de datos')
    })
})

routerCursos.get('/id/:id', (req, res) => {
    conexion.query('SELECT * FROM cursos WHERE id = ?', [req.params.id]).then(rows => {
        if (rows.length === 0) return res.status(404).send('Curso no encontrado')
        res.send(rows)
    }).catch(err => {
        console.error(err)
        res.status(500).send('Error al buscar el curso')
    })
})

routerCursos.get('/categoria/:categoria', (req, res) => {
    conexion.query('SELECT * FROM cursos WHERE categoria = ?', [req.params.categoria]).then(rows => {
        if (rows.length === 0) return res.status(404).send('No hay cursos en esta categoría')
        res.send(rows)
    }).catch(err => {
        console.error(err)
        res.status(500).send('Error al filtrar por categoria')
    })
})

routerCursos.get('/nivel/:nivel', (req, res) => {
    conexion.query('SELECT * FROM cursos WHERE nivel = ?', [req.params.nivel]).then(rows => {
        if (rows.length === 0) return res.status(404).send('No hay cursos en este nivel')
        res.send(rows)
    }).catch(err => {
        console.error(err)
        res.status(500).send('Error al filtrar por nivel')
    })
})

routerCursos.post('/', async (req, res) => {
    try {
        const { id, categoria, titulo, lenguaje_tema, vistas, nivel } = req.body
        const result = await conexion.query(
            'INSERT INTO cursos VALUES(?, ?, ?, ?, ?, ?)',
            [id, categoria, titulo, lenguaje_tema, vistas, nivel]
        )
        res.status(201).send({ mensaje: 'Curso insertado', id })
    } catch (err) {
        console.error(err)
        res.status(500).send('Error al insertar curso')
    }
})



module.exports = routerCursos