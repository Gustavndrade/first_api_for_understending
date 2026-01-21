import express from 'express';

const app = express()
app.use(express.json())

const persons = []

app.post('/users', (request, response) => {
    persons.push(request.body)

    response.status(201).json(request.body)
})

app.get('/users', (request, response) => {

    response.status(200).json(persons)
})

app.listen(3000)


//mongoDB

// user do banco:
// gustavo

// senha do banco:
// senhadobancodeestudos