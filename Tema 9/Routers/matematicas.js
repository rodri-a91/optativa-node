const express = require('express')

const routerMatematicas = express.Router()

const { matematicas } = require('../Datos/cursos.js').infoCursos

routerMatematicas.get('/', (req, res) => {
    res.send(JSON.stringify(matematicas))
})

routerMatematicas.get('/:tema', (req, res) => {
    const tema = req.params.tema

    const resultados = matematicas.filter(curso => curso.tema === tema)

    if (resultados.length === 0) {
        return res.status(404).send(`No se encontraron cursos de ${tema}`)
    }

    res.send(JSON.stringify(resultados))
})

routerMatematicas.post('/', (req, res) => {
    let cursoNuevo = req.body
    matematicas.push(cursoNuevo)
    res.send(JSON.stringify(matematicas))
})

routerMatematicas.put('/:id', (req, res) => {
    const cursoActualizado = req.body

    const id = req.params.id

    const indice = matematicas.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        matematicas[indice] = cursoActualizado
    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }
    res.send(JSON.stringify(matematicas))
})

routerMatematicas.patch("/:id", (req, res) => {
    const infoActualizada = req.body

    const id = req.params.id

    const indice = matematicas.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        const cursoAModificar = matematicas[indice]
        Object.assign(cursoAModificar, infoActualizada)
    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }

    res.send(JSON.stringify(matematicas))
})

routerMatematicas.delete('/:id', (req, res) => {
    const id = req.params.id

    const indice = matematicas.findIndex(curso => curso.id == id)

    if (indice >= 0) {
        matematicas.splice(indice, 1)
    }

    else {
        return res.status(404).send(`No se encontró el curso con el siguiente identificador: ${id}`)
    }

    res.send(JSON.stringify(matematicas))

})

module.exports = routerMatematicas