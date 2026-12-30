const express=require('express')

const app=express()

const morgan = require('morgan')
morgan.token('body', function (req, res) { return JSON.stringify(req.body) })
app.use(morgan(morgan.tiny+ ' :body'))

app.use(express.json())

const cors = require('cors')
app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.static('dist'))

let people=[
    {
      "name": "Arto Hellas",
      "number": "040-123456",
      "id": "1"
    },
    {
      "name": "Ada Lovelace",
      "number": "39-44-5323523",
      "id": "2"
    },
    {
      "name": "Dan Abramov",
      "number": "12-43-234345",
      "id": "3"
    },
    {
      "name": "Mary Poppendieck",
      "number": "39-23-6423122",
      "id": "4"
    },
    {
      "name": "whatchovy",
      "number": "1",
      "id": "QoPRBTS3k74"
    },
    {
      "name": "12",
      "number": "121",
      "id": "UX6zoZOyeZA"
    },
    {
      "name": "damn",
      "number": "12",
      "id": "vAKpN7V84Jw"
    },
    {
      "name": "fuck",
      "number": "12",
      "id": "XCulsaFTmp8"
    }
  ]

app.get('/api/people',(request,response)=>{
    response.json(people)
})

app.get('/info',(q,r)=>{
    r.send(`
        <p>Phonebook has info for ${people.length} people</p>
        <p>${new Date()}</p>
    `)
})

app.get('/api/people/:id',(q,r)=>{
    const id=q.params.id
    const person=people.find(p=>p.id===id)
    if(person){
        r.json(person)
    }else{
        r.status(404).end()
    }
})

app.delete('/api/people/:id',(q,r)=>{
    const id=q.params.id
    people=people.filter(p=>p.id!==id)
    r.status(204).end()
})

const generateId=()=>{
    return String(Math.floor(Math.random()*10000))
}

app.post('/api/people',(q,r)=>{
    const body=q.body
    if(body.name && body.number){
        const person={
            name:body.name,
            number:body.number,
            id:generateId()
        }
        people.push(person)
        r.json(people)
    }
    else{
        r.status(404).json({error:'missing name or number'})
    }
})

const unknownEndpoint=(q,r)=>{
  r.status(404).json({
    error:"wtf are you getttting!"
  })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})