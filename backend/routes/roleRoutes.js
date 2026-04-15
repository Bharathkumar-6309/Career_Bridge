import express from 'express';
import { getRoles, getRoadmap } from '../controllers/roleController.js';

const router = express.Router();

router.get('/roles', getRoles);
router.get('/roadmap/:roleId', getRoadmap);

export default router;
