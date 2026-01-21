import express from 'express';
import { prisma } from './lib/prisma.js';
const app = express()
app.use(express.json())

//criar
app.post('/users', async (req, res) => {
    await prisma.user.create({
        data: {
            age: req.body.age,
            email: req.body.email,
            name: req.body.name
        }
    })
    res.status(201).json(req.body)
})

//listar
app.get('/users', async (req, res) => {

    const users = await prisma.user.findMany()

    res.status(200).json(users)
})

//alterar
app.put('/users/:id', async (req, res) => {

    await prisma.user.update({
        where: {
            id: req.params.id
        },

        data: {
            age: req.body.age,
            email: req.body.email,
            name: req.body.name
        }
    })

    res.json(req.body)
})

//deletar
app.delete('/users/:name', async (req, res)=> {

    await prisma.user.delete({
        where: {
            name: req.params.name
        }
    })

    res.json()
})

app.listen(3000)