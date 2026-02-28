const express = require("express");
const app = express();

app.use(express.json());

const messages = {}; 
// Structure:
// {
//   username: [ { from: "sender", text: "hello" } ]
// }

app.post("/send", (req, res) => {
    const { from, to, message } = req.body;

    if (!messages[to]) {
        messages[to] = [];
    }

    messages[to].push({
        from: from,
        text: message
    });

    res.json({ status: "sent" });
});

app.get("/fetch/:username", (req, res) => {
    const user = req.params.username;

    const userMessages = messages[user] || [];
    messages[user] = []; // Clear after fetch (once per command)

    res.json(userMessages);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
