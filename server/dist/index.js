"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ws_1 = require("ws");
const dotenv_1 = require("dotenv");
const app = (0, express_1.default)();
(0, dotenv_1.config)();
//define a port
const port = process.env.PORT || 8080;
const server = app.listen(port, () => console.log(`Server running on port ${port}`));
const wss = new ws_1.WebSocketServer({ server });
wss.on("connection", (ws) => {
    ws.on("message", (data) => {
        console.log("data from client: ", data);
        ws.send("thanks buddy!");
    });
});
//# sourceMappingURL=index.js.map