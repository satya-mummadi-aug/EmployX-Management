
import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import './App.css'
const API_URL = 'https://express-fact-clark-phrases.trycloudflare.com/api/employees'
const EMPLOYEES_PER_PAGE = 5

const CHART_COLORS = [
  '#0d6efd',
  '#198754',
  '#ffc107',
  '#dc3545',
  '#6610f2',
  '#fd7e14',
  '#20c997',
]

function App() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [salarySort, setSalarySort] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    salary: '',
  })

  // FETCH EMPLOYEES
  const fetchEmployees = async () => {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch employees')
      }

      const data = await response.json()
      setEmployees(data)
      setError('')
    } catch {
      setError('Backend connection failed. Please start Spring Boot.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  // HANDLE INPUT
  const handleInputChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  // OPEN ADD MODAL
  const openAddModal = () => {
    setEditingEmployee(null)

    setFormData({
      name: '',
      email: '',
      department: '',
      salary: '',
    })

    setShowModal(true)
  }

  // OPEN EDIT MODAL
  const openEditModal = (employee) => {
    setEditingEmployee(employee)

    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: employee.salary,
    })

    setShowModal(true)
  }

  // CLOSE MODAL
  const closeModal = () => {
    setShowModal(false)
    setEditingEmployee(null)
  }

  // ADD AND UPDATE EMPLOYEE
  const handleSubmit = async (e) => {
    e.preventDefault()

    const isEditing = editingEmployee !== null

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editingEmployee.id}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            salary: Number(formData.salary),
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Unable to save employee. Check email uniqueness.')
      }

      closeModal()
      setCurrentPage(1)
      await fetchEmployees()

      alert(
        isEditing
          ? 'Employee updated successfully!'
          : 'Employee added successfully!'
      )
    } catch (err) {
      alert(err.message)
    }
  }

  // DELETE EMPLOYEE
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Unable to delete employee')
      }

      await fetchEmployees()
      alert('Employee deleted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // DEPARTMENT OPTIONS
  const departments = [
    'All',
    ...new Set(employees.map((employee) => employee.department)),
  ]

  // DEPARTMENT CHART DATA
  const departmentChartData = Object.entries(
    employees.reduce((result, employee) => {
      result[employee.department] =
        (result[employee.department] || 0) + 1
      return result
    }, {})
  ).map(([department, count]) => ({
    department,
    employees: count,
  }))

  // DEPARTMENT-WISE EMPLOYEE COUNT
  const departmentSummary = Object.entries(
    employees.reduce((result, employee) => {
      result[employee.department] =
        (result[employee.department] || 0) + 1
      return result
    }, {})
  ).map(([department, count]) => ({
    department,
    count,
  }))

  // SALARY CHART DATA
  const salaryChartData = employees.map((employee) => ({
    name: employee.name,
    salary: Number(employee.salary),
  }))

  // SALARY STATISTICS
  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary),
    0
  )

  const averageSalary =
    employees.length > 0
      ? totalSalary / employees.length
      : 0

  const highestSalary =
    employees.length > 0
      ? Math.max(...employees.map((employee) => Number(employee.salary)))
      : 0

  // SEARCH AND DEPARTMENT FILTER
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText) ||
      employee.department.toLowerCase().includes(searchText)

    const matchesDepartment =
      departmentFilter === 'All' ||
      employee.department === departmentFilter

    return matchesSearch && matchesDepartment
  })

  // SALARY SORTING
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    if (salarySort === 'lowToHigh') {
      return Number(a.salary) - Number(b.salary)
    }

    if (salarySort === 'highToLow') {
      return Number(b.salary) - Number(a.salary)
    }

    return 0
  })

  // EXPORT EMPLOYEES TO CSV
  const exportEmployees = () => {
    if (sortedEmployees.length === 0) {
      alert('No employees available to export!')
      return
    }

    const headers = [
      'ID',
      'Name',
      'Email',
      'Department',
      'Salary',
    ]

    const rows = sortedEmployees.map((employee) => [
      employee.id,
      employee.name,
      employee.email,
      employee.department,
      employee.salary,
    ])

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\r\n')

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'Employee_List.csv'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  // PAGINATION
  const totalPages = Math.ceil(
    sortedEmployees.length / EMPLOYEES_PER_PAGE
  )

  const startIndex = (currentPage - 1) * EMPLOYEES_PER_PAGE

  const paginatedEmployees = sortedEmployees.slice(
    startIndex,
    startIndex + EMPLOYEES_PER_PAGE
  )

  // RESET PAGE WHEN FILTERS CHANGE
  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const handleDepartmentChange = (value) => {
    setDepartmentFilter(value)
    setCurrentPage(1)
  }

  const handleSalarySortChange = (value) => {
    setSalarySort(value)
    setCurrentPage(1)
  }

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">

      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-primary px-4 py-3">
        <span className="navbar-brand fw-bold fs-4">
          Employee Management
        </span>
        <span className="text-white">Admin Dashboard</span>
      </nav>

      <div className="container py-5">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold">Dashboard</h2>
            <p className="text-muted">Manage your employees</p>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <button
              className="btn btn-success"
              type="button"
              onClick={exportEmployees}
            >
              Export Employees
            </button>

            <button
              className="btn btn-primary"
              type="button"
              onClick={openAddModal}
            >
              + Add Employee
            </button>
          </div>
        </div>

        {/* EMPLOYEE STATISTICS */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Total Employees</h6>
              <h2 className="fw-bold">{employees.length}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Departments</h6>
              <h2 className="fw-bold">{departments.length - 1}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Active Employees</h6>
              <h2 className="fw-bold">{employees.length}</h2>
            </div>
          </div>

        </div>

        {/* SALARY STATISTICS */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Total Salary</h6>
              <h2 className="fw-bold text-success">
                ₹{totalSalary.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Average Salary</h6>
              <h2 className="fw-bold text-primary">
                ₹{Math.round(averageSalary).toLocaleString('en-IN')}
              </h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <h6 className="text-muted">Highest Salary</h6>
              <h2 className="fw-bold text-danger">
                ₹{highestSalary.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>

        </div>

        {/* DEPARTMENT SUMMARY */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">
              Department-wise Employee Count
            </h5>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Department</th>
                    <th>Employees Count</th>
                  </tr>
                </thead>

                <tbody>
                  {departmentSummary.length > 0 ? (
                    departmentSummary.map((item) => (
                      <tr key={item.department}>
                        <td className="fw-semibold">
                          {item.department}
                        </td>
                        <td>
                          <span className="badge bg-primary">
                            {item.count} Employees
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="text-center text-muted">
                        No departments available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* DASHBOARD CHARTS */}
        <div className="row g-4 mb-4">

          {/* DEPARTMENT CHART */}
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-4">
                  Department-wise Employees
                </h5>

                {departmentChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={departmentChartData}
                        dataKey="employees"
                        nameKey="department"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {departmentChartData.map((entry, index) => (
                          <Cell
                            key={entry.department}
                            fill={CHART_COLORS[index % CHART_COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-muted text-center py-5">
                    No department data available
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* SALARY CHART */}
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-4">
                  Employee Salary Comparison
                </h5>

                {salaryChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={salaryChartData}
                      margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="name"
                        angle={-20}
                        textAnchor="end"
                        height={65}
                        interval={0}
                      />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [`₹${value}`, 'Salary']}
                      />
                      <Bar
                        dataKey="salary"
                        fill="#0d6efd"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-muted text-center py-5">
                    No salary data available
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* EMPLOYEE TABLE */}
        <div className="card shadow-sm border-0">
          <div className="card-body">

            {/* SEARCH, FILTER AND SORT */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

              <h4 className="fw-bold mb-0">
                Employee List
              </h4>

              <div className="d-flex gap-2 flex-wrap">

                <input
                  type="text"
                  className="form-control"
                  style={{ width: '220px' }}
                  placeholder="Search employee..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />

                <select
                  className="form-select"
                  style={{ width: '180px' }}
                  value={departmentFilter}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                >
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department === 'All'
                        ? 'All Departments'
                        : department}
                    </option>
                  ))}
                </select>

                <select
                  className="form-select"
                  style={{ width: '180px' }}
                  value={salarySort}
                  onChange={(e) => handleSalarySortChange(e.target.value)}
                >
                  <option value="default">Default Order</option>
                  <option value="lowToHigh">Salary: Low to High</option>
                  <option value="highToLow">Salary: High to Low</option>
                </select>

              </div>
            </div>

            {/* TABLE */}
            {loading ? (
              <p className="text-center">Loading employees...</p>
            ) : error ? (
              <p className="text-danger text-center">{error}</p>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">

                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {paginatedEmployees.length > 0 ? (
                        paginatedEmployees.map((employee) => (
                          <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                            <td>₹{employee.salary}</td>

                            <td>
                              <div className="d-flex gap-2">
                                <button
                                  className="btn btn-sm btn-warning"
                                  type="button"
                                  onClick={() => openEditModal(employee)}
                                >
                                  Edit
                                </button>

                                <button
                                  className="btn btn-sm btn-danger"
                                  type="button"
                                  onClick={() => handleDelete(employee.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-4 text-muted"
                          >
                            No employees found
                          </td>
                        </tr>
                      )}
                    </tbody>

                  </table>
                </div>

                {/* PAGINATION CONTROLS */}
                {sortedEmployees.length > 0 && (
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">

                    <p className="text-muted mb-0">
                      Showing {startIndex + 1} to{' '}
                      {Math.min(
                        startIndex + EMPLOYEES_PER_PAGE,
                        sortedEmployees.length
                      )}{' '}
                      of {sortedEmployees.length} employees
                    </p>

                    <div className="d-flex align-items-center gap-2">

                      <button
                        className="btn btn-outline-primary"
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        Previous
                      </button>

                      <span className="fw-bold">
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        className="btn btn-outline-primary"
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        Next
                      </button>

                    </div>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      </div>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editingEmployee
                    ? 'Edit Employee'
                    : 'Add New Employee'}
                </h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label className="form-label">Employee Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter employee name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      name="department"
                      className="form-control"
                      placeholder="Enter department"
                      value={formData.department}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Salary</label>
                    <input
                      type="number"
                      name="salary"
                      className="form-control"
                      placeholder="Enter salary"
                      min="1"
                      value={formData.salary}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    {editingEmployee
                      ? 'Update Employee'
                      : 'Save Employee'}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
