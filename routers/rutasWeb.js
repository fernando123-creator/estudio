import { Router } from "express";
const router = Router();

let tareas = [];

router.post('/task', (req, res) => {
    const {descripcion} = req.body;
    if (!descripcion) {
        return res.status(400).json({ERROR: 'EL CAMPO DEBE LLENARSE'})
    }

    const newTask = {
        id: tareas.length + 1,
        descripcion
    };

    tareas.push(newTask);

    res.status(201).json(newTask);
});

router.get('/task', (req, res) => {
    res.json(tareas);
});


router.delete('/task/:id', (req, res) =>{
    const id = parseInt(req.params.id);

    const task = tareas.filter(t => t.id !== id);
    if (!task) {
        return res.status(400).json({ERROR: 'TAREA NO ELIMINADA'})
    }

    tareas = task;
    res.status(200).send();

});

export default router;