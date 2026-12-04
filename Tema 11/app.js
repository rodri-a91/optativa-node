const express = require('express')
const pool = require('./db/db')
const app = express()

const routerCursos = require('./routers/RouterCursos.js')
app.use('/api/cursos', routerCursos)

app.get('/', (req, res) => {
    res.send('Escuchando servidor de Cursos...')
})

const PUERTO = process.env.PORT || 3000

app.listen(PUERTO, () => {
    console.log(`El servidor está escuchando en el puerto ${PUERTO}`)
})