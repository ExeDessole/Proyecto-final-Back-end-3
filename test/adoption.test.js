const request = require('supertest');
const express = require('express');
const chai = require('chai');
const expect = chai.expect;
const adoptionRouter = require('../routers/adoption.router');

const app = express();
app.use(express.json());
app.use('/adoption', adoptionRouter);

describe('Adoption Router', () => {
  it('should get all adoptions', async () => {
    const res = await request(app).get('/adoption');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('should get adoption by id', async () => {
    const res = await request(app).get('/adoption/1');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('id', 1);
  });

  it('should return 404 for non-existent id', async () => {
    const res = await request(app).get('/adoption/999');
    expect(res.status).to.equal(404);
  });

  it('should create a new adoption', async () => {
    const res = await request(app).post('/adoption').send({ pet: 'Bird', adopter: 'Bob' });
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('pet', 'Bird');
  });

  it('should update an adoption', async () => {
    const res = await request(app).put('/adoption/1').send({ pet: 'Updated Dog' });
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('pet', 'Updated Dog');
  });

  it('should delete an adoption', async () => {
    const res = await request(app).delete('/adoption/1');
    expect(res.status).to.equal(204);
  });
});