import express from "express";
import {getTimetables,createTimetable, deleteTimetable, updateTimetable} from "../controller/timetableController.js";

const router=express.Router();

router.get('/',getTimetables);
router.post('/insert', createTimetable);
router.put('/:id', updateTimetable);
router.delete('/:id', deleteTimetable);

export default router;