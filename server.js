import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 3000;
const API_KEY = "aa8cf86e";

app.use(cors());

app.get("/clima/:cidade", async (req, res) => {
    const cidade = req.params.cidade;

    try{
        const url = `http://api.hgbrasil.com/weather?key=${API_KEY}&city_name=${encodeURIComponent(cidade)}`;
        const response = await fetch (url);
        const data = await response.json();

        if (data.results) {
            res.json({
                cidade: data.results.city,
                temperatura: `${data.results.temp}°C`,
                clima: data.results.description,
                vento: data.results.wind_speedy
            });
        }else {
            res.status(400).json({ erro: "Cidade não encontrada ou erro na API."})
        }
    }catch (error) {
        res.status(500).json({ erro: "Erro ao buscar clima", detalhe: error.message });
    }
});

app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:3000`)
});