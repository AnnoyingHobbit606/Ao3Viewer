import express from "express";
import {getFics,getOneFic,createFic, deleteFic, updateFic} from "../controller/ficController.js";
import { get } from "node:http";

const router=express.Router();

router.get('/',getFics);
router.get('/:id',getOneFic)
router.post('/', createFic);
router.put('/:id', updateFic);
router.delete('/:id', deleteFic);

export default router;