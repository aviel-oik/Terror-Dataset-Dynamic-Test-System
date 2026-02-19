import express from "express"
import cors from "cors"
import fs from "fs/promises"
import csv from "async-csv"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/dataset", async (req, res) => {
    try {
        const dataCsv = await fs.readFile("../server/data/terrorData.csv", "utf8");
        const arr = await csv.parse(dataCsv, { columns: true });
        arr.shift();
        const selectRows = [];
        for (let i = 0; i < 50; i++) {
            const randomIndex = Math.floor(Math.random() * arr.length);
            selectRows.push(arr[randomIndex]);
        }
        res.json(selectRows)
    }
    catch (error) {
        res.status(500).json({ message: "Write to csv fail" });

    }
})

app.post("/save-result", async (req, res) => {
    const { player, score } = req.body;
    const result = { player, score };
    try {
        const data = await fs.readFile("../server/data/results.json", "utf8");
        const results = JSON.parse(data);
        results.push(result);
        await fs.writeFile("../server/data/results.json", JSON.stringify(results, null, 2));
        res.json({ message: "success" });
    }
    catch (error) {
        res.status(500).json({ message: "Write to json fail" });
    }
})

app.listen(3020, () => {
    console.log("running...")
})
