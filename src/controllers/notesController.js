import { Note } from '../models/note.js';
import creataError from 'http-errors';

export const getAllNotes = async (req, res) => {
    const notes = await Note.find();
    res.status(200).json(notes);
};