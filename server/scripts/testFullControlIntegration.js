const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const http = require('http');
const mongoose = require('mongoose');
const app = require('../app');
const Admin = require('../models/Admin');

let server;
let baseUrl;

async function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(
      url,
      {
        method,
        headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          let json;
          try {
            json = JSON.parse(data);
          } catch (e) {
            json = data;
          }
          resolve({ status: res.statusCode, body: json });
        });
      }
    );

    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting Full Control Integration Test Suite...\n');

  // Start test server on dynamic port
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://127.0.0.1:${port}`;
      console.log(`📡 Test server running at ${baseUrl}`);
      resolve();
    });
  });

  // Ensure DB connected
  if (mongoose.connection.readyState !== 1) {
    await new Promise((res) => mongoose.connection.once('connected', res));
  }

  let testPassed = 0;
  let testFailed = 0;

  function assert(condition, message, details = null) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      testPassed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`, details ? JSON.stringify(details) : '');
      testFailed++;
    }
  }

  try {
    // 1. Public Endpoints
    console.log('\n--- 1. Testing Public Endpoints ---');
    const cabTypesRes = await request('GET', '/api/cab-types');
    assert(cabTypesRes.status === 200, 'GET /api/cab-types returns 200', cabTypesRes);
    assert(Array.isArray(cabTypesRes.body?.data?.cabTypes || cabTypesRes.body?.data?.types), 'Returns cabTypes array');

    const cabsRes = await request('GET', '/api/cabs');
    assert(cabsRes.status === 200, 'GET /api/cabs returns 200', cabsRes);
    assert(Array.isArray(cabsRes.body?.data?.cabs), 'Returns cabs array');

    const dealsRes = await request('GET', '/api/hotel-deals');
    assert(dealsRes.status === 200, 'GET /api/hotel-deals returns 200', dealsRes);
    assert(Array.isArray(dealsRes.body?.data?.deals), 'Returns deals array');

    const hotelDealsRes = await request('GET', '/api/hotel-deals?type=hotel');
    assert(hotelDealsRes.status === 200, 'GET /api/hotel-deals?type=hotel returns 200', hotelDealsRes);
    assert(
      hotelDealsRes.body?.data?.deals.every((d) => d.dealType === 'hotel'),
      'All returned deals are hotel deals'
    );

    const flightDealsRes = await request('GET', '/api/hotel-deals?type=flight');
    assert(flightDealsRes.status === 200, 'GET /api/hotel-deals?type=flight returns 200', flightDealsRes);
    assert(
      flightDealsRes.body?.data?.deals.every((d) => d.dealType === 'flight'),
      'All returned deals are flight deals'
    );

    // 2. Authentication & RBAC
    console.log('\n--- 2. Testing Authentication & RBAC ---');
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@yougotravel.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';

    const loginRes = await request('POST', '/api/admin/login', {
      email: adminEmail,
      password: adminPassword,
    });
    assert(loginRes.status === 200, 'Admin login succeeds');
    const adminToken = loginRes.body?.data?.token;
    assert(Boolean(adminToken), 'Admin token received');

    // Create a staff user for RBAC test if not present
    let staffUser = await Admin.findOne({ email: 'staff_test@yougotravel.com' });
    if (!staffUser) {
      staffUser = new Admin({
        name: 'Staff Test User',
        email: 'staff_test@yougotravel.com',
        passwordHash: await Admin.hashPassword('StaffPassword@123'),
        role: 'staff',
        isActive: true,
      });
      await staffUser.save();
    }
    const staffLoginRes = await request('POST', '/api/admin/login', {
      email: 'staff_test@yougotravel.com',
      password: 'StaffPassword@123',
    });
    assert(staffLoginRes.status === 200, 'Staff login succeeds');
    const staffToken = staffLoginRes.body?.data?.token;

    // Staff attempts to create a Cab Type -> Must be blocked (403)
    const staffCreateType = await request(
      'POST',
      '/api/admin/cab-types',
      { name: 'Unauthorized Bus Type' },
      staffToken
    );
    assert(staffCreateType.status === 403, 'Staff cannot create Cab Type (403 Forbidden enforced)');

    // 3. Admin Cab Type Management & Dependency Protection
    console.log('\n--- 3. Testing Admin Cab Type CRUD & Dependency Protection ---');
    const createTypeRes = await request(
      'POST',
      '/api/admin/cab-types',
      { name: 'Electric EV Sedan' },
      adminToken
    );
    assert(createTypeRes.status === 201, 'Admin can create Cab Type');
    const newTypeId = createTypeRes.body?.data?.cabType?._id;

    // Create a cab using this cab type
    const createCabRes = await request(
      'POST',
      '/api/admin/cabs',
      {
        name: 'Tata Tigor EV Special',
        type: 'Electric EV Sedan',
        cabTypeId: newTypeId,
        seats: '4 Passengers',
        ratePerKm: 15,
        driverCharge: 400,
        airportPickupRate: 1100,
        nightHaltCharge: 350,
        minimumKmPerDay: 200,
        extraKmRate: 15,
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341',
        isAvailable: true,
        isActive: true,
      },
      adminToken
    );
    assert(createCabRes.status === 201, 'Admin can create Cab with new type');
    const newCabId = createCabRes.body?.data?.cab?._id;

    // Duplicate Cab
    const duplicateCabRes = await request(
      'POST',
      `/api/admin/cabs/${newCabId}/duplicate`,
      {},
      adminToken
    );
    assert(duplicateCabRes.status === 201, 'POST /api/admin/cabs/:id/duplicate succeeds');
    assert(duplicateCabRes.body?.data?.cab?.isActive === false, 'Duplicated cab is draft (isActive: false)');
    assert(duplicateCabRes.body?.data?.cab?.name.startsWith('Copy of'), 'Duplicated cab name prefixed with "Copy of"');
    const duplicateCabId = duplicateCabRes.body?.data?.cab?._id;

    // Attempt to delete Cab Type while cab is assigned -> MUST fail with 400!
    const deleteBlockedType = await request(
      'DELETE',
      `/api/admin/cab-types/${newTypeId}`,
      null,
      adminToken
    );
    assert(
      deleteBlockedType.status === 400,
      'DELETE /api/admin/cab-types/:id blocked when cabs are assigned',
      deleteBlockedType
    );

    // Delete duplicated cab (permanent)
    const delDupCab = await request(
      'DELETE',
      `/api/admin/cabs/${duplicateCabId}?permanent=true`,
      null,
      adminToken
    );
    assert(delDupCab.status === 200, 'Admin can permanently delete draft cab', delDupCab);

    // Soft delete original cab
    const softDelCab = await request(
      'DELETE',
      `/api/admin/cabs/${newCabId}`,
      null,
      adminToken
    );
    assert(softDelCab.status === 200, 'Admin soft deletes active cab (sets isActive: false)', softDelCab);

    // Permanent delete original cab
    const permDelCab = await request(
      'DELETE',
      `/api/admin/cabs/${newCabId}?permanent=true`,
      null,
      adminToken
    );
    assert(permDelCab.status === 200, 'Admin permanently deletes inactive cab', permDelCab);

    // Now delete Cab Type -> MUST succeed!
    const deleteTypeRes = await request(
      'DELETE',
      `/api/admin/cab-types/${newTypeId}`,
      null,
      adminToken
    );
    assert(deleteTypeRes.status === 200, 'Admin deletes Cab Type after cabs unassigned', deleteTypeRes);

    // 4. Admin Hotel & Flight Deal Management
    console.log('\n--- 4. Testing Admin Hotel & Flight Deals (CRUD, Duplicate, Soft/Hard Delete) ---');
    // Create Flight Deal
    const createFlightRes = await request(
      'POST',
      '/api/admin/hotel-deals',
      {
        dealType: 'flight',
        fromCity: 'Ahmedabad (AMD)',
        toCity: 'Jaipur (JAI)',
        airline: 'SpiceJet',
        tripType: 'round-trip',
        startingPrice: 4299,
        description: 'Direct flight with free seat selection and meal',
        isActive: true,
      },
      adminToken
    );
    assert(createFlightRes.status === 201, 'Admin can create Flight Deal');
    const newFlightId = createFlightRes.body?.data?.deal?._id;

    // Duplicate Flight Deal
    const dupFlightRes = await request(
      'POST',
      `/api/admin/hotel-deals/${newFlightId}/duplicate`,
      {},
      adminToken
    );
    assert(dupFlightRes.status === 201, 'POST /api/admin/hotel-deals/:id/duplicate succeeds');
    assert(dupFlightRes.body?.data?.deal?.isActive === false, 'Duplicated flight deal is draft');
    const dupFlightId = dupFlightRes.body?.data?.deal?._id;

    // Clean up flight deals
    const delDupFlight = await request('DELETE', `/api/admin/hotel-deals/${dupFlightId}?permanent=true`, null, adminToken);
    assert(delDupFlight.status === 200, 'Flight deal permanently deleted', delDupFlight);
    const softDelFlight = await request('DELETE', `/api/admin/hotel-deals/${newFlightId}`, null, adminToken);
    assert(softDelFlight.status === 200, 'Flight deal soft deleted', softDelFlight);
    const permDelFlight = await request('DELETE', `/api/admin/hotel-deals/${newFlightId}?permanent=true`, null, adminToken);
    assert(permDelFlight.status === 200, 'Flight deal permanently deleted after deactivation', permDelFlight);

    // Clean up staff test user
    await Admin.deleteOne({ _id: staffUser._id });

    console.log('\n========================================================');
    console.log(`🏁 Integration Tests Result: ${testPassed} Passed, ${testFailed} Failed.`);
    if (testFailed === 0) {
      console.log('🎉 ALL INTEGRATION TESTS PASSED PERFECTLY!\n');
    } else {
      console.error('❌ Some tests failed. Check logs above.\n');
      process.exit(1);
    }
  } catch (err) {
    console.error('❌ Test execution error:', err);
    process.exit(1);
  } finally {
    if (server) server.close();
    await mongoose.disconnect();
    process.exit(testFailed === 0 ? 0 : 1);
  }
}

runTests();
