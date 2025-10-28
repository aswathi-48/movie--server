const Joi = require('joi');
const { Entry } = require('../models');
const path = require('path');

const entrySchema = Joi.object({
  title: Joi.string().required(),
  type: Joi.string().valid('Movie','TV Show').required(),
  director: Joi.string().allow('', null),
  budget: Joi.string().allow('', null),
  location: Joi.string().allow('', null),
  duration: Joi.string().allow('', null),
  year: Joi.string().allow('', null),
  notes: Joi.string().allow('', null),
posterUrl: Joi.string().allow('', null),
});

// Create with file handler
exports.createEntryWithFile = async (req, res) => {
  try {
    const body = { ...req.body };

    if (req.file) {
      body.posterUrl = `/uploads/${req.file.filename}`;
    }

    const { error, value } = entrySchema.validate(body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const entry = await Entry.create(value);
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
// Get with pagination + search + filters
exports.getEntries = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const offset = parseInt(req.query.offset) || 0;

    // filters
    const q = req.query.q ? String(req.query.q).trim() : null; // search text
    const type = req.query.type ? String(req.query.type) : null;
    const year = req.query.year ? String(req.query.year) : null;

    // build where
    const { Op } = require('sequelize');
    const where = {};
    if (type) where.type = type;
    if (year) where.year = year;
    if (q) {
      where[Op.or] = [
        { title: { [Op.like]: `%${q}%` } },
        { director: { [Op.like]: `%${q}%` } },
      ];
    }

    const { count, rows } = await Entry.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit, offset
    });

    res.json({ total: count, entries: rows });
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.getEntry = async (req, res) => {
  try {
    const entry = await Entry.findByPk(req.params.id);
    if (!entry) return res.status(404).json({ error: 'Not found' });
    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateEntryWithFile = async (req, res) => {
  try {
    const id = req.params.id;
    const { id: _, createdAt, updatedAt, ...body } = req.body;
    if (req.file) body.posterUrl = `/uploads/${req.file.filename}`;

    const { error, value } = entrySchema.validate(body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const entry = await Entry.findByPk(id);
    if (!entry) return res.status(404).json({ error: 'Not found' });
    await entry.update(value);
    res.json(entry);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.deleteEntry = async (req, res) => {
  try {
    const entry = await Entry.findByPk(req.params.id);
    if (!entry) return res.status(404).json({ error: 'Not found' });
    await entry.destroy();
    res.json({ success: true });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
