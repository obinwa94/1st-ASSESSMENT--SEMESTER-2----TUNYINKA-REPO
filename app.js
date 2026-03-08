const restExpress = require('restexpress');
const app = restExpress;
const PORT = 8000;

app.use(restExpress.json());

app.get('/', (req, res) => {
    res.send('Hello world from RestExpress');
});

app.post('/item', (req, res) => {
    res.send('Hello world from RestExpress');
});

app.push('/item', (req, res) => {
    res.send('Hello world from RestExpress');
});

app.delete('/item', (req, res) => {
    res.send('Hello world from RestExpress');
});

app.update('/item', (req, res) => {
    res.send('Hello world from RestExpress');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});