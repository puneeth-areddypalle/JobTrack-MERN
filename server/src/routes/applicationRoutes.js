import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';

const router = Router();
const statuses = ['Applied', 'Interview', 'Selected', 'Rejected'];

function validatePayload(body, partial = false) {
  const errors = [];
  if (!partial || body.company !== undefined) {
    if (typeof body.company !== 'string' || !body.company.trim()) errors.push('Company is required.');
  }
  if (!partial || body.role !== undefined) {
    if (typeof body.role !== 'string' || !body.role.trim()) errors.push('Role is required.');
  }
  if (body.status !== undefined && !statuses.includes(body.status)) errors.push('Invalid application status.');
  if (body.packageLpa !== undefined && body.packageLpa !== null &&
      (!Number.isFinite(Number(body.packageLpa)) || Number(body.packageLpa) < 0)) {
    errors.push('Package must be a non-negative number.');
  }
  if (errors.length) {
    const error = new Error(errors.join(' '));
    error.status = 400;
    throw error;
  }
}

router.get('/', async (req, res, next) => {
  try {
    const { search = '', status = '' } = req.query;
    const query = {};
    if (status && statuses.includes(status)) query.status = status;
    if (search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = [
        { company: { $regex: safeSearch, $options: 'i' } },
        { role: { $regex: safeSearch, $options: 'i' } }
      ];
    }
    const applications = await Application.find(query).sort({ appliedDate: -1, createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID.' });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    validatePayload(req.body);
    const application = await Application.create({
      company: req.body.company.trim(),
      role: req.body.role.trim(),
      status: req.body.status || 'Applied',
      location: req.body.location || '',
      packageLpa: req.body.packageLpa === '' || req.body.packageLpa === undefined ? null : req.body.packageLpa,
      appliedDate: req.body.appliedDate || Date.now(),
      notes: req.body.notes || ''
    });
    res.status(201).json({ success: true, data: application });
  } catch (error) { next(error); }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID.' });
    validatePayload(req.body, true);
    const updates = { ...req.body };
    if (typeof updates.company === 'string') updates.company = updates.company.trim();
    if (typeof updates.role === 'string') updates.role = updates.role.trim();
    if (updates.packageLpa === '') updates.packageLpa = null;
    const application = await Application.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID.' });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, message: 'Application deleted successfully.' });
  } catch (error) { next(error); }
});

export default router;
