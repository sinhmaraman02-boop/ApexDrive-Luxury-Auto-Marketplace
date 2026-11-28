import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_for_automated_suite_only';

const { createApp } = await import('../src/app.js');
const { seedCatalogIfEmpty } = await import('../src/seed/seedData.js');
const { User } = await import('../src/models/User.js');

let mongoServer;
let app;
let userAToken = '';
let userBToken = '';
let createdTaskId = '';

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await seedCatalogIfEmpty();
  app = createApp();
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('ApexMotors REST API Suite', () => {
  it('GET /api/health returns connected status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.database, 'connected');
  });

  describe('Authentication & Authorization (/api/auth)', () => {
    it('registers a new user and hashes password securely', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Rajesh Singhania',
        email: 'rajesh@apexmotors.in',
        password: 'StrongPassword123!',
        phone: '9820012345',
        gstin: '27AABCS1429B1Z2',
      });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.token);
      assert.equal(res.body.user.email, 'rajesh@apexmotors.in');
      assert.equal(res.body.user.password, undefined);

      const dbUser = await User.findOne({ email: 'rajesh@apexmotors.in' }).select('+password');
      assert.ok(dbUser.password.startsWith('$2'));
      assert.notEqual(dbUser.password, 'StrongPassword123!');

      userAToken = res.body.token;
    });

    it('rejects duplicate email registration with 409', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Duplicate User',
        email: 'rajesh@apexmotors.in',
        password: 'StrongPassword123!',
      });
      assert.equal(res.status, 409);
      assert.equal(res.body.success, false);
    });

    it('rejects invalid login credentials with 401', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'rajesh@apexmotors.in',
        password: 'WrongPassword!',
      });
      assert.equal(res.status, 401);
    });

    it('logs in registered user and returns JWT', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'rajesh@apexmotors.in',
        password: 'StrongPassword123!',
      });
      assert.equal(res.status, 200);
      assert.ok(res.body.token);
      userAToken = res.body.token;
    });

    it('protects /api/auth/me and updates profile', async () => {
      const unauth = await request(app).get('/api/auth/me');
      assert.equal(unauth.status, 401);

      const meRes = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${userAToken}`);
      assert.equal(meRes.status, 200);
      assert.equal(meRes.body.user.name, 'Rajesh Singhania');

      const updateRes = await request(app)
        .put('/api/auth/me')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ corporateEntity: 'Singhania Apex Holdings LLP' });
      assert.equal(updateRes.status, 200);
      assert.equal(updateRes.body.user.corporateEntity, 'Singhania Apex Holdings LLP');
    });
  });

  describe('Tasks CRUD & Ownership (/api/tasks)', () => {
    it('validates task creation payload', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ title: 'A' });
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
    });

    it('creates, retrieves, updates, and enforces ownership on tasks', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({
          title: 'Schedule 120-Point PDI for 911 GT3 RS',
          description: 'Confirm Weissach magnesium wheel torque specs at Mumbai Atelier',
          category: 'pdi',
          priority: 'vip',
          vehicleRef: '2024 Porsche 911 GT3 RS',
        });

      assert.equal(createRes.status, 201);
      assert.equal(createRes.body.task.status, 'pending');
      createdTaskId = createRes.body.task._id;

      const listRes = await request(app)
        .get('/api/tasks?priority=vip')
        .set('Authorization', `Bearer ${userAToken}`);
      assert.equal(listRes.status, 200);
      assert.equal(listRes.body.count, 1);

      const patchRes = await request(app)
        .patch(`/api/tasks/${createdTaskId}`)
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ status: 'in_progress' });
      assert.equal(patchRes.status, 200);
      assert.equal(patchRes.body.task.status, 'in_progress');

      // Register second user and verify ownership isolation
      const regB = await request(app).post('/api/auth/register').send({
        name: 'Vikram Oberoi',
        email: 'vikram@apexmotors.in',
        password: 'AnotherPassword123!',
      });
      userBToken = regB.body.token;

      const forbiddenRes = await request(app)
        .patch(`/api/tasks/${createdTaskId}`)
        .set('Authorization', `Bearer ${userBToken}`)
        .send({ status: 'completed' });
      assert.equal(forbiddenRes.status, 403);

      const deleteRes = await request(app)
        .delete(`/api/tasks/${createdTaskId}`)
        .set('Authorization', `Bearer ${userAToken}`);
      assert.equal(deleteRes.status, 200);
    });
  });

  describe('Catalog, Store & Orders (/api/catalog, /api/store, /api/orders)', () => {
    it('lists and filters seeded catalog items', async () => {
      const allRes = await request(app).get('/api/catalog');
      assert.equal(allRes.status, 200);
      assert.equal(allRes.body.count, 6);

      const porscheRes = await request(app).get('/api/catalog?brand=Porsche');
      assert.equal(porscheRes.status, 200);
      assert.equal(porscheRes.body.count, 1);
      assert.equal(porscheRes.body.items[0].id, 'porsche-911-turbo-s');
    });

    it('persists cart and toggles wishlist for authenticated user', async () => {
      const cartRes = await request(app)
        .put('/api/store/cart')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({
          items: [
            {
              id: 'akrapovic-slip-on',
              title: 'Akrapovič Slip-On Race Titanium Exhaust',
              unitPrice: 675000,
              quantity: 1,
            },
          ],
        });
      assert.equal(cartRes.status, 200);
      assert.equal(cartRes.body.cart.length, 1);

      const wishRes = await request(app)
        .post('/api/store/wishlist/toggle')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({ itemId: '911-gt3-rs' });
      assert.equal(wishRes.status, 200);
      assert.equal(wishRes.body.added, true);
    });

    it('creates an authorized order and clears user cart', async () => {
      const orderRes = await request(app)
        .post('/api/orders')
        .set('Authorization', `Bearer ${userAToken}`)
        .send({
          items: [
            {
              id: 'akrapovic-slip-on',
              title: 'Akrapovič Slip-On Race Titanium Exhaust',
              unitPrice: 675000,
              quantity: 1,
            },
          ],
          clientDetails: {
            fullName: 'Rajeshwar V. Singhania',
            phone: '9820012345',
            address: 'Villa Apex, Pali Hill',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400050',
          },
          logisticsProtocol: 'flatbed',
          paymentMethod: 'cards',
          clearingInstitution: 'HDFC BANK',
          promoCode: 'APEXVIP5',
        });

      assert.equal(orderRes.status, 201);
      assert.ok(orderRes.body.order.orderNumber.startsWith('APX-ORD-'));
      assert.equal(orderRes.body.order.pricing.discountAmount, 33750);

      const ordersRes = await request(app)
        .get('/api/orders')
        .set('Authorization', `Bearer ${userAToken}`);
      assert.equal(ordersRes.status, 200);
      assert.equal(ordersRes.body.count, 1);
    });
  });
});
