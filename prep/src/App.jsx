import { Route, Routes } from 'react-router-dom';
import UserManagementDashboard from './day2/UserManagementDashboard';
function App() {
  return (
    <Routes>
      <Route path="/userDashboard" element={<UserManagementDashboard />} />
    </Routes>
  );
}

export default App;
