'use client';
import React from 'react';

// const fetchUserList = async()=>{

//     const fetchData = await fetch('https://jsonplaceholder.typicode.com/users');
//     const response = await fetchData.json();
//     console.log("🚀 ~ fetchUserList ~ responsec :", response,response)
//     return response;

// }
// const userList = fetchUserList()
// trying new method intruduce with react 19,
// const userData = use(userList);
const UserManagementDashboard = () => {
  const [users, setUsers] = React.useState([]);
  const [searchTerm, setSearchTerm] = React.useState<string>('');
  const [pendingOrError, setPendingOrError] = React.useState({
    pending: false,
    error: '',
  });

  const renderUser = React.useCallback(async (signal) => {
    try {
      setPendingOrError((pre) => ({ ...pre, pending: true }));
      const fetchData = await fetch(
        'https://jsonplaceholder.typicode.com/users',
        { signal },
      );
      if (!fetchData.ok) {
        throw new Error('Failed to fetch users');
      }
      const response = await fetchData.json();
      setUsers(response);
      setPendingOrError((pre) => ({ ...pre, pending: false, error: '' }));
    } catch (error) {
      if (error.name === 'AbortError') {
        return;
      }
      setPendingOrError((pre) => ({
        ...pre,
        pending: false,
        error: 'error while fetching api',
      }));
    }
  }, []);
  React.useEffect(() => {
    const controller = new AbortController();
    renderUser(controller.signal);
    return () => controller.abort();
  }, [renderUser]);

  if (pendingOrError.pending) {
    return <>Loading....</>;
  }

  if (pendingOrError.error) {
    return (
      <>
        <div>error while fetch please retry</div>
        <button onClick={renderUser}>refetch the user list</button>
      </>
    );
  }

  const search = searchTerm.trim().toLowerCase();
  const filterUser = users.filter((list) => {
    return (
      list?.name?.toLowerCase().includes(search) ||
      list?.email?.toLowerCase().includes(search)
    );
  });

  return (
    <div>
      <div> Search user name and email</div>{' '}
      <input
        type="text"
        name="search"
        value={searchTerm}
        onChange={(event) => {
          setSearchTerm(event.target.value);
        }}
      />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {filterUser.length < 1 ? (
            <tr>
              <td colSpan={4}> no user found </td>
            </tr>
          ) : (
            filterUser.map(({ id, name, email, phone, company }) => {
              return (
                <tr key={id}>
                  <td>{name}</td>

                  <td>{email}</td>

                  <td>{phone}</td>
                  <td>{company?.name}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
export default UserManagementDashboard;
