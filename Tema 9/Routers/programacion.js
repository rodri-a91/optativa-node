const express = require('express')

const routerProgramacion = express.Router()

routerProgramacion.use(express.json())

const { programacion } = require('../Datos/cursos.js').infoCursos

routerProgramacion.get('/', (req, res) => {
    res.send(JSON.stringify(programacion))
})


routerProgramacion.get('/:lenguaje', (req, res) => {
    const lenguaje = req.params.lenguaje

    const resultados = programacion.filter(curso => curso.lenguaje === lenguaje)

    if (resultados.length === 0) {
        return res.status(404).send(`No se encontraron cursos de ${lenguaje}`)
    }

    // ORDEN DE MENOR A MAYOR
    if (req.query.ordenar === 'vistas') {
        return res.send(JSON.stringify(resultados.sort((a, b) => a.vistas - b.vistas)))
    }

    res.send(resultados)
})

routerProgramacion.get('/:lenguaje/:nivel', (req, res) => {
    const lenguaje = req.params.lenguaje
    const nivel = req.params.nivel

    const resultados = programacion.filter(curso => curso.lenguaje === lenguaje && curso.nivel === nivel)

    if (resultados.length === 0) {
        return res.status(404).send(`No se encontraron cursos de ${lenguaje} con el nivel ${nivel}`)
    }

    res.send(JSON.stringify(resultados))
})


routerProgramacion.post('/', (req, res) => {

    let cursoNuevo = req.body
    programacion.push(cursoNuevo)
    res.send(JSON.stringify(programacion))
})

routerProgramacion.put('/:id', (req, res) => {
    const cursoActualizado = req.body

    const id = req.params.id

    const indice = programacion.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        programacion[indice] = cursoActualizado

    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }
    res.send(JSON.stringify(programacion))
})

routerProgramacion.patch("/:id", (req, res) => {
    const infoActualizada = req.body

    const id = req.params.id

    const indice = programacion.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        const cursoAModificar = programacion[indice]
        Object.assign(cursoAModificar, infoActualizada)
    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }

    res.send(JSON.stringify(programacion))
})

routerProgramacion.delete('/:id', (req, res) => {
    const id = req.params.id

    const indice = programacion.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        programacion.splice(indice, 1)
    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }

    res.send(JSON.stringify(programacion))

})



module.exports = routerProgramacion