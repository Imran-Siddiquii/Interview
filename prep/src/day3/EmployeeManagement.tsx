import React from 'react';
import UserProfile from '../day4/UserProfile.tsx';
const initialEmployees = [
  { id: 1, name: 'Rahul Sharma', department: 'Engineering', active: true },
  { id: 2, name: 'Priya Singh', department: 'Design', active: true },
  { id: 3, name: 'Amit Kumar', department: 'Engineering', active: false },
  { id: 4, name: 'Neha Verma', department: 'HR', active: true },
  { id: 5, name: 'Imran Khan', department: 'Engineering', active: true },
  { id: 6, name: 'Sneha Patel', department: 'Design', active: false },
  { id: 7, name: 'Vikram Rao', department: 'HR', active: false },
  { id: 8, name: 'Ananya Das', department: 'Engineering', active: true },
];

const departments = [...new Set(initialEmployees.map((emp) => emp.department))];

const statusList = [
  ...new Set(
    initialEmployees.map((list) => (list.active ? 'Active' : 'Inactive')),
  ),
];
const EmployeeManagement = () => {
  const [employee, setEmployees] = React.useState(initialEmployees);
  const [searchTemp, setSearchTemp] = React.useState('');
  const [filterDepartment, setFilterDepartment] = React.useState('all');
  const [filterStatus, serFilterStatus] = React.useState('all');
  const searchValue = searchTemp.toLowerCase().trim();

  //   const filterEmployees = React.useMemo(() => {
  //     let calculateFilter = employee;
  //     if (filterDepartment !== 'all') {
  //       calculateFilter = employee.filter(
  //         (list) => list.department === filterDepartment,
  //       );
  //     }
  //     if (searchValue && filterDepartment !== 'all') {
  //       calculateFilter = calculateFilter.filter((list) =>
  //         list.name.toLowerCase().includes(searchValue),
  //       );
  //     }
  //     if (searchValue && filterDepartment === 'all') {
  //       calculateFilter = employee.filter((list) =>
  //         list.name.toLowerCase().includes(searchValue),
  //       );
  //     }
  //     // active and inactive
  //     if (filterStatus !== 'all' && filterDepartment !== 'all') {
  //       if (filterStatus === 'Active') {
  //         return calculateFilter.filter((list) => list.active);
  //       }
  //       if (filterStatus === 'Inactive') {
  //         return calculateFilter.filter((list) => !list.active);
  //       }
  //     }
  //     if (filterDepartment === 'all' && !searchTemp) {
  //       if (filterStatus === 'Active') {
  //         return calculateFilter.filter((list) => list.active);
  //       }
  //       if (filterStatus === 'Inactive') {
  //         return calculateFilter.filter((list) => !list.active);
  //       }
  //     }
  //     if (searchTemp && filterDepartment === 'all') {
  //       if (filterStatus === 'Active') {
  //         return calculateFilter.filter((list) => list.active);
  //       }
  //       if (filterStatus === 'Inactive') {
  //         return calculateFilter.filter((list) => !list.active);
  //       }
  //     }
  //     return calculateFilter;
  //   }, [searchTemp, filterDepartment, filterStatus, employee]);

  const filterEmployees = React.useMemo(() => {
    return employee.filter((list) => {
      const matchesSearch = list.name.toLowerCase().includes(searchValue);

      const matchesDepartment =
        filterDepartment === 'all' || list.department === filterDepartment;

      const matchesStatus =
        filterStatus === 'all' ||
        (filterStatus === 'Active' && list.active) ||
        (filterStatus === 'Inactive' && !list.active);

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employee, searchValue, filterDepartment, filterStatus]);
  const resetFilter = () => {
    setSearchTemp('');
    serFilterStatus('all');
    setFilterDepartment('all');
  };

  const totalEmployees = employee.length;

  const activeEmployees = employee.filter((employee) => employee.active).length;

  const inactiveEmployees = totalEmployees - activeEmployees;

  const updateStatus = (itemId: number) => {
    // const findItem = employee.find((list) => list.id == itemId);
    // if (findItem) {
    //   findItem.active = !findItem.active;
    // }
    // const check = employee.map((list) =>
    //   list.id == findItem?.id ? findItem : list,
    // );
    // setEmployees(check);
    setEmployees((previousEmployee) =>
      previousEmployee.map((list) =>
        list.id == itemId ? { ...list, active: !list.active } : list,
      ),
    );
  };
  return (
    <>
      <div>
        <h3 style={{ fontSize: '20px' }}>Employee Management</h3>
        <span>Search employee : </span>
        <input
          type="text"
          value={searchTemp}
          onChange={(e) => {
            setSearchTemp(e.target.value);
          }}
        />
        <label htmlFor="department">Department Filter:</label>

        <select
          name="department"
          id="department"
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
        >
          <option value="all">All</option>
          {departments.length > 0 &&
            departments?.map((departmentList: any) => (
              <option key={departmentList} value={departmentList}>
                {departmentList}
              </option>
            ))}
        </select>

        <label htmlFor="status">Status Filter:</label>

        <select
          name="status"
          id="status"
          value={filterStatus}
          onChange={(e) => serFilterStatus(e.target.value)}
        >
          <option value="all">All</option>
          {statusList.length > 0 &&
            statusList?.map((statusList: any) => (
              <option key={statusList} value={statusList}>
                {statusList}
              </option>
            ))}
        </select>
        <span>Total Employees : {totalEmployees} </span>
        <span>Active Employees : {activeEmployees}</span>
        <span>Inactive Employees :{inactiveEmployees}</span>

        <span>Reset Filter : </span>
        <button type="button" onClick={resetFilter}>
          {' '}
          Reset Filter
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {filterEmployees.map(({ id, name, department, active }) => {
            return (
              <tr key={id}>
                <td>{name}</td>
                <td>{department}</td>
                <td>{active ? 'Active' : 'Inactive'}</td>
                <td>
                  <button
                    style={{ backgroundColor: active ? 'green' : 'red' }}
                    onClick={() => updateStatus(id)}
                  >
                    Update status
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <UserProfile />
    </>
  );
};

export default EmployeeManagement;
