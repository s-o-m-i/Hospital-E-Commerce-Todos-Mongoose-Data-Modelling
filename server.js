import dotenv from 'dotenv';
import express from 'express';
dotenv.config()
const app = express();
const port = process.env.PORT || 4000


app.use(express.static('dist'))

// app.get('/', (req, res) => {
//     res.send('Server is ready')
// })

app.get('/api/jokes', (req, res) => {
    const jokes = [
{id: 1,
    title: "A joke",
    content: "This is a joke"
}
    ]
    res.send(jokes)
})

app.listen(port, () => console.log(`Server is running on PORT = ${port}`))