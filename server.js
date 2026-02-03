import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(rutas)
app.use(express.static(path.join(__dirname, 'public')));

import rutas from './routers/rutasWeb.js'

app.listen(PORT, () => {
    console.log('SERVIDOR CORRIENDO...');
});
