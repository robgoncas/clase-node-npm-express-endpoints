const express = require("express");

const app = express();

app.get('/home',(req, res)=>{
    // con express se utiliza res.status no res.writeHead (Node)
    // res.writeHead(200, { 'Content-Type': 'text/html' });
    res.status(200).type('text/html')
    .send('<h1>Bienvenido a nuestra landing page</h1>');

});

app.get('/nuestro-equipo',(req, res)=>{
      res.status(200).type('text/html')
    .send(`<h1>Este es nuestro equipo</h1>
        <p>Este es un parrafo</p>
        <p>Este es un parrafo</p>
        <p>Este es un parrafo</p>
        <p>Este es un parrafo</p>
        <p>Este es un parrafo</p>
        `);
});

// app.get('/nuestro-clientes',(req, res)=>{

// });

// app.get('/productos',(req, res)=>{

// });

// app.get('/contactanos',(req, res)=>{

// });


app.listen(3000, ()=>{
    console.log('Servidor activo en http://localhost:3000');
})



