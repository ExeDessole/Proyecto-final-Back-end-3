const express = require('express');
const router = express.Router();

// Mock data
let adoptions = [
  { id: 1, pet: 'Dog', adopter: 'John' },
  { id: 2, pet: 'Cat', adopter: 'Jane' },
];

// Endpoints
/**
 * @swagger
 * /adoption:
 *   get:
 *     summary: Get all adoptions
 *     responses:
 *       200:
 *         description: List of adoptions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   pet:
 *                     type: string
 *                   adopter:
 *                     type: string
 */
router.get('/', (req, res) => {
  res.json(adoptions);
});

/**
 * @swagger
 * /adoption/{id}:
 *   get:
 *     summary: Get adoption by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Adoption data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 pet:
 *                   type: string
 *                 adopter:
 *                   type: string
 *       404:
 *         description: Adoption not found
 */
router.get('/:id', (req, res) => {
  const adoption = adoptions.find(a => a.id == req.params.id);
  if (adoption) res.json(adoption);
  else res.status(404).json({ error: 'Adoption not found' });
});

/**
 * @swagger
 * /adoption:
 *   post:
 *     summary: Create a new adoption
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pet
 *               - adopter
 *             properties:
 *               pet:
 *                 type: string
 *               adopter:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created adoption
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 pet:
 *                   type: string
 *                 adopter:
 *                   type: string
 */
router.post('/', (req, res) => {
  const newAdoption = { id: adoptions.length + 1, ...req.body };
  adoptions.push(newAdoption);
  res.status(201).json(newAdoption);
});

/**
 * @swagger
 * /adoption/{id}:
 *   put:
 *     summary: Update adoption by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pet:
 *                 type: string
 *               adopter:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated adoption
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 pet:
 *                   type: string
 *                 adopter:
 *                   type: string
 *       404:
 *         description: Adoption not found
 */
router.put('/:id', (req, res) => {
  const index = adoptions.findIndex(a => a.id == req.params.id);
  if (index !== -1) {
    adoptions[index] = { ...adoptions[index], ...req.body };
    res.json(adoptions[index]);
  } else res.status(404).json({ error: 'Adoption not found' });
});

/**
 * @swagger
 * /adoption/{id}:
 *   delete:
 *     summary: Delete adoption by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Deleted
 *       404:
 *         description: Adoption not found
 */
router.delete('/:id', (req, res) => {
  const index = adoptions.findIndex(a => a.id == req.params.id);
  if (index !== -1) {
    adoptions.splice(index, 1);
    res.status(204).send();
  } else res.status(404).json({ error: 'Adoption not found' });
});

module.exports = router;