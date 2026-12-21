import { Route, Routes } from 'react-router-dom';
import UserManagementDashboard from './day2/UserManagementDashboard';
import EmployeeManagement from './day3/EmployeeManagement';
function App() {
  return (
    <Routes>
      <Route path="/userDashboard" element={<UserManagementDashboard />} />
      <Route path='/employeeManagement' element = {<EmployeeManagement/>}/>
    </Routes>
  );
}

export default App;
