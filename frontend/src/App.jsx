
import { useState, useEffect, useCallback } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/employees';

const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Sales'];

const navigation = [
  { to: '/', label: 'Dashboard', icon: '▦', end: true },
  { to: '/employees', label: 'Employees', icon: '♙' },
  { to: '/departments', label: 'Departments', icon: '▤' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

function Sidebar({ isOpen, onNavigate, administrator }) {
  return (
    <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
      <h2 className="brand">EMS<span>.</span></h2>
      <p className="menu-label">MAIN MENU</p>

      <nav className="navigation" aria-label="Main navigation">
        {navigation.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `menu-item${isActive ? ' selected' : ''}`
            }
          >
            <span className="menu-icon" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">PM</div>
        <div>
          <strong>{administrator.name}</strong>
          <small>Admin Account</small>
        </div>
      </div>
    </aside>
  );
}

function Dashboard({ employees }) {
  const activeCount = employees.filter(
    employee => employee.status === 'Active'
  ).length;

  const employeeCounts = departments.map(department => ({
    name: department,
    count: employees.filter(
      employee => employee.department === department
    ).length,
  }));

  return (
    <>
      <section className="welcome">
        <h1>Welcome Back! Version 1.5</h1>
        <p>Here's what's happening with your workforce today.</p>
      </section>

      <section className="stats" aria-label="Employee statistics">
        <div className="stat-card">
          <span>Total Employees</span>
          <h2>{employees.length}</h2>
          <small>All registered employees</small>
        </div>

        <div className="stat-card">
          <span>Active Employees</span>
          <h2>{activeCount}</h2>
          <small>Currently active</small>
        </div>

        <div className="stat-card">
          <span>Inactive Employees</span>
          <h2>{employees.length - activeCount}</h2>
          <small>Currently inactive</small>
        </div>

        <div className="stat-card">
          <span>Departments</span>
          <h2>{departments.length}</h2>
          <small>Organization departments</small>
        </div>
      </section>

      <section className="department-summary">
        <div className="section-heading">
          <div>
            <h2>Department statistics</h2>
            <p>Employee distribution across departments</p>
          </div>
        </div>

        <div className="department-summary-grid">
          {employeeCounts.map(({ name, count }) => (
            <div className="department-summary-item" key={name}>
              <span>{name}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function EmployeeDirectory({
  employees,
  search,
  onSearchChange,
  onAdd,
  onEdit,
  onDelete,
  loading,
}) {
  const filteredEmployees = employees.filter(employee =>
    `${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="employee-section">
      <div className="section-heading">
        <div>
          <h2>Employee Directory</h2>
          <p>View and manage employee information</p>
        </div>

        <button className="add-button" onClick={onAdd}>
          + Add Employee
        </button>
      </div>

      <input
        className="search"
        type="search"
        placeholder="Search by name, email or department..."
        value={search}
        onChange={event => onSearchChange(event.target.value)}
        aria-label="Search employees"
      />

      {loading && <p>Loading employees...</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>EMPLOYEE</th>
              <th>DEPARTMENT</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map(employee => (
              <tr key={employee.id}>
                <td>
                  <strong>{employee.name}</strong>
                  <small className="email">{employee.email}</small>
                </td>

                <td>{employee.department}</td>
                <td>{employee.role}</td>

                <td>
                  <span className={`status ${employee.status.toLowerCase()}`}>
                    {employee.status}
                  </span>
                </td>

                <td>
                  <button
                    className="edit-button"
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => onDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {!loading && filteredEmployees.length === 0 && (
              <tr>
                <td colSpan={5} className="empty">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DepartmentsPage({ employees }) {
  return (
    <section className="departments-grid" aria-label="Departments">
      {departments.map(department => {
        const count = employees.filter(
          employee => employee.department === department
        ).length;

        return (
          <article className="department-card" key={department}>
            <span className="department-icon" aria-hidden="true">▤</span>
            <h2>{department}</h2>
            <p>{count} {count === 1 ? 'employee' : 'employees'}</p>
          </article>
        );
      })}
    </section>
  );
}

function SettingsPage({
  administrator,
  profileMessage,
  onProfileChange,
  onProfileSave,
  notificationsEnabled,
  onNotificationsChange,
  theme,
  onThemeChange,
}) {
  return (
    <div className="settings-layout">
      <section className="settings-card">
        <h2>Administrator profile</h2>
        <p>Manage your profile and account preferences.</p>

        {profileMessage && (
          <p className="profile-message" role="status">
            {profileMessage}
          </p>
        )}

        <form className="settings-form" onSubmit={onProfileSave}>
          <label htmlFor="admin-name">Full name</label>
          <input
            id="admin-name"
            name="name"
            value={administrator.name}
            onChange={onProfileChange}
            required
          />

          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            name="email"
            type="email"
            value={administrator.email}
            onChange={onProfileChange}
            required
          />

          <button className="add-button" type="submit">
            Save profile
          </button>
        </form>
      </section>

      <section className="settings-card">
        <h2>Account settings</h2>
        <p>Choose how your account and dashboard behave.</p>

        <label className="setting-option" htmlFor="notifications">
          <span>
            <strong>Email notifications</strong>
            <small>Receive important employee updates</small>
          </span>

          <input
            id="notifications"
            type="checkbox"
            checked={notificationsEnabled}
            onChange={event =>
              onNotificationsChange(event.target.checked)
            }
          />
        </label>

        <label className="setting-option theme-option" htmlFor="theme">
          <span>
            <strong>Theme preference</strong>
            <small>Choose the dashboard appearance</small>
          </span>

          <select
            id="theme"
            value={theme}
            onChange={event => onThemeChange(event.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </section>
    </div>
  );
}

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [profileMessage, setProfileMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const [administrator, setAdministrator] = useState({
    name: 'Administrator',
    email: 'admin@company.com',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    department: 'IT',
    role: '',
    status: 'Active',
  });

  const location = useLocation();

  // GET - Fetch employees from MongoDB
  const loadEmployees = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch employees');
      }

      // Convert MongoDB _id into the id used by React
      const formattedEmployees = data.map(employee => ({
        ...employee,
        id: employee._id,
      }));

      setEmployees(formattedEmployees);
      setApiError('');
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const pageDetails = {
    '/': [
      'Employee Dashboard',
      "Manage your organization's employees",
    ],
    '/employees': [
      'Employees',
      'Manage your employee directory',
    ],
    '/departments': [
      'Departments',
      'View teams and employee counts',
    ],
    '/settings': [
      'Settings',
      'Manage your administrator account',
    ],
  };

  const [pageTitle, pageDescription] =
    pageDetails[location.pathname] ?? pageDetails['/'];

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function openAddForm() {
    setEditingId(null);

    setForm({
      name: '',
      email: '',
      department: 'IT',
      role: '',
      status: 'Active',
    });

    setApiError('');
    setShowForm(true);
  }

  function openEditForm(employee) {
    setEditingId(employee.id);

    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      role: employee.role,
      status: employee.status,
    });

    setApiError('');
    setShowForm(true);
  }

  // POST - Add employee and PUT - Update employee
  async function handleSubmit(event) {
    event.preventDefault();
    setApiError('');

    try {
      const nameParts = form.name.trim().split(/\s+/);
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' ');

      const employeeData = {
        firstName,
        lastName,
        email: form.email,
        department: form.department,
        role: form.role,
        status: form.status,
      };

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employeeData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save employee');
      }

      setShowForm(false);
      setEditingId(null);

      await loadEmployees();
    } catch (error) {
      setApiError(error.message);
    }
  }

  // DELETE - Remove employee
  async function deleteEmployee(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    setApiError('');

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete employee');
      }

      await loadEmployees();
    } catch (error) {
      setApiError(error.message);
    }
  }

  function handleProfileChange(event) {
    setAdministrator({
      ...administrator,
      [event.target.name]: event.target.value,
    });

    setProfileMessage('');
  }

  function handleProfileSave(event) {
    event.preventDefault();
    setProfileMessage('Profile saved.');
  }

  const routeContent = (
    <Routes>
      <Route
        path="/"
        element={<Dashboard employees={employees} />}
      />

      <Route
        path="/employees"
        element={
          <EmployeeDirectory
            employees={employees}
            search={search}
            onSearchChange={setSearch}
            onAdd={openAddForm}
            onEdit={openEditForm}
            onDelete={deleteEmployee}
            loading={loading}
          />
        }
      />

      <Route
        path="/departments"
        element={<DepartmentsPage employees={employees} />}
      />

      <Route
        path="/settings"
        element={
          <SettingsPage
            administrator={administrator}
            profileMessage={profileMessage}
            onProfileChange={handleProfileChange}
            onProfileSave={handleProfileSave}
            notificationsEnabled={notificationsEnabled}
            onNotificationsChange={setNotificationsEnabled}
            theme={theme}
            onThemeChange={setTheme}
          />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  return (
    <div className={`app${theme === 'dark' ? ' dark-theme' : ''}`}>
      {isSidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar
        isOpen={isSidebarOpen}
        onNavigate={() => setIsSidebarOpen(false)}
        administrator={administrator}
      />

      <main className="main">
        <header className="topbar">
          <div className="topbar-title">
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={
                isSidebarOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={isSidebarOpen}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              ☰
            </button>

            <div>
              <h2>{pageTitle}</h2>
              <p>{pageDescription}</p>
            </div>
          </div>

          <div className="admin-tag">{administrator.name}</div>
        </header>

        {apiError && (
          <p role="alert" style={{ color: 'red', padding: '10px' }}>
            {apiError}
          </p>
        )}

        {routeContent}
      </main>

      {showForm && (
        <div className="modal-overlay">
          <form className="employee-form" onSubmit={handleSubmit}>
            <h2>
              {editingId ? 'Edit Employee' : 'Add New Employee'}
            </h2>

            <label htmlFor="employee-name">Full Name</label>
            <input
              id="employee-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              required
            />

            <label htmlFor="employee-email">Email Address</label>
            <input
              id="employee-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />

            <label htmlFor="employee-department">Department</label>
            <select
              id="employee-department"
              name="department"
              value={form.department}
              onChange={handleChange}
            >
              {departments.map(department => (
                <option key={department}>{department}</option>
              ))}
            </select>

            <label htmlFor="employee-role">Job Role</label>
            <input
              id="employee-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Enter job role"
              required
            />

            <label htmlFor="employee-status">Status</label>
            <select
              id="employee-status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="add-button">
                Save Employee
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
