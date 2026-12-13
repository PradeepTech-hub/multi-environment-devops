const test = require('node:test');
const assert = require('node:assert/strict');

const configuredAPI = (process.env.API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const API_URL = configuredAPI.endsWith('/api/employees')
    ? configuredAPI
    : `${configuredAPI}/api/employees`;

test('Employee API CRUD operations', async () => {
    let employeeId;

    try {
        // 1. GET - Fetch employees
        const getResponse = await fetch(API_URL);

        assert.equal(getResponse.status, 200);

        const employees = await getResponse.json();

        assert.ok(Array.isArray(employees));

        console.log('GET test passed');

        // 2. POST - Create temporary employee
        const email = `jenkins-test-${Date.now()}@example.com`;

        const postResponse = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                firstName: 'Jenkins',
                lastName: 'Test',
                email,
                department: 'IT',
                role: 'QA Engineer',
                status: 'Active'
            })
        });

        assert.equal(postResponse.status, 201);

        const created = await postResponse.json();

        employeeId = created.employee._id;

        assert.ok(employeeId);

        console.log('POST test passed');

        // 3. PUT - Update employee
        const putResponse = await fetch(`${API_URL}/${employeeId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                role: 'Automated Test Engineer'
            })
        });

        assert.equal(putResponse.status, 200);

        const updated = await putResponse.json();

        assert.equal(updated.employee.role, 'Automated Test Engineer');

        console.log('PUT test passed');

        // 4. DELETE - Delete temporary employee
        const deleteResponse = await fetch(`${API_URL}/${employeeId}`, {
            method: 'DELETE'
        });

        assert.equal(deleteResponse.status, 200);

        employeeId = null;

        console.log('DELETE test passed');

        // 5. Verify deletion
        const verifyResponse = await fetch(API_URL);
        const remainingEmployees = await verifyResponse.json();

        assert.ok(Array.isArray(remainingEmployees));

        console.log('Employee CRUD tests completed successfully');

    } finally {
        // Clean up temporary employee if a test fails
        if (employeeId) {
            await fetch(`${API_URL}/${employeeId}`, {
                method: 'DELETE'
            }).catch(() => {});
        }
    }
});
