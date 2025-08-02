import React, { useState, useEffect } from 'react';
import './App.css';

const initialUsers = [
  { id: 1, name: 'Alice', age: 25, active: true, roles: ['admin', 'editor'] },
  { id: 2, name: 'Bob', age: 30, active: false, roles: ['viewer'] },
  { id: 3, name: 'Charlie', age: 22, active: true, roles: ['editor'] },
  { id: 4, name: 'David', age: 28, active: false, roles: ['admin', 'viewer'] },
  { id: 5, name: 'Eva', age: 35, active: true, roles: ['editor', 'viewer'] },
];

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [searchText, setSearchText] = useState('');
  const [foundUser, setFoundUser] = useState(null);

  const [newUserData, setNewUserData] = useState({
    name: '',
    age: '',
    id: '',
    active: true,
    roles: '',
  });

  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [currentRoleFilter, setCurrentRoleFilter] = useState('all');
  const [currentSortOrder, setCurrentSortOrder] = useState('none');

  useEffect(() => {
    console.log('--- Initial User Names (using forEach) ---');
    users.forEach(user => console.log(user.name));
    console.log('------------------------------------');
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewUserData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const onAddUserSubmit = (e) => {
    e.preventDefault();

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    
    const userToAdd = {
      id: Number(newUserData.id) || newId,
      name: newUserData.name,
      age: Number(newUserData.age),
      active: newUserData.active,
      roles: newUserData.roles.split(',').map(role => role.trim()).filter(role => role),
    };

    setUsers(currentUsers => currentUsers.concat(userToAdd));
    
    setShowAddUserForm(false);
    
    setNewUserData({
      name: '',
      age: '',
      id: '',
      active: true,
      roles: '',
    });
  };

  const onSearchChange = (e) => {
    const term = e.target.value;
    setSearchText(term);

    if (term) {
      const lowerCaseTerm = term.toLowerCase();
      const found = users.find(user => user.name.toLowerCase() === lowerCaseTerm);
      setFoundUser(found);
    } else {
      setFoundUser(null);
    }
  };

  const openAddUserForm = () => {
    setShowAddUserForm(true);
  };
  
  const allUser = () => {
    let usersToList = users;

    if (foundUser && searchText) {
      usersToList = [foundUser];
    } else {
      if (currentRoleFilter !== 'all') {
        usersToList = usersToList.filter(user => user.roles.includes(currentRoleFilter));
      }
    }

    const sortedUsers = [...usersToList].sort((a, b) => {
      if (currentSortOrder === 'asc') {
        return a.age - b.age;
      } else if (currentSortOrder === 'desc') {
        return b.age - a.age;
      }
      return 0;
    });

    return sortedUsers.map(user => (
      <li key={user.id} className="user-list-item user-item-with-button">
        <span>{user.name} (Age: {user.age}) - Roles: {user.roles.join(', ')}</span>
        <button
          onClick={() => {
            setUsers(currentUsers => {
              const indexToRemove = currentUsers.findIndex(u => u.id === user.id);
              if (indexToRemove !== -1) {
                const newUsers = [...currentUsers];
                newUsers.splice(indexToRemove, 1);
                return newUsers;
              }
              return currentUsers;
            });
          }}
          className="button delete-button small-button"
        >
          Remove
        </button>
      </li>
    ));
  };

  const activeUser = () => {
    const activeUsersOnly = users.filter(user => user.active);

    return activeUsersOnly.map(user => (
      <li key={user.id} className="user-list-item">
        {user.name} (Age: {user.age})
      </li>
    ));
  };

  const statistics = () => {
    const anyInactive = users.some(user => !user.active);
    const allActive = users.every(user => user.active);

    const totalAge = users.reduce((sum, user) => sum + user.age, 0);
    const averageAge = users.length > 0 ? (totalAge / users.length).toFixed(2) : 'N/A';

    return (
      <>
        {allActive && (
          <p className="statistics-message success">
            <strong>Activity Status:</strong> All users are active!
          </p>
        )}
        {anyInactive && !allActive && (
          <p className="statistics-message warning">
            <strong>Activity Status:</strong> Some users are inactive.
          </p>
        )}
        <p className="statistics-item">
          <strong>Average Age of All Users:</strong> {averageAge}
        </p>
      </>
    );
  };

  return (
    <div className="app-container">
      <div className="top-bar">
        <div>
          <input
            type="text"
            placeholder="Search users by exact name..."
            value={searchText}
            onChange={onSearchChange}
            className="search-input"
          />
        </div>
        <div>
          <button
            onClick={openAddUserForm}
            className="add-user-button-top"
          >
            Add User
          </button>
        </div>
      </div>

      {showAddUserForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">Add New User</h3>
            <form onSubmit={onAddUserSubmit}>
              <div className="form-group">
                <label className="form-label">Name:</label>
                <input
                  type="text"
                  name="name"
                  value={newUserData.name}
                  onChange={handleAddFormChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Age:</label>
                <input
                  type="number"
                  name="age"
                  value={newUserData.age}
                  onChange={handleAddFormChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">ID Number:</label>
                <input
                  type="number"
                  name="id"
                  value={newUserData.id}
                  onChange={handleAddFormChange}
                  className="form-input"
                  placeholder="Optional ID"
                />
              </div>
              <div className="form-group-checkbox">
                <input
                  type="checkbox"
                  name="active"
                  checked={newUserData.active}
                  onChange={handleAddFormChange}
                  className="form-checkbox"
                />
                <label className="form-label-inline">Active</label>
              </div>
              <div className="form-group">
                <label className="form-label">Role:</label>
                <input
                  type="text"
                  name="roles"
                  placeholder="e.g., admin, viewer"
                  value={newUserData.roles}
                  onChange={handleAddFormChange}
                  className="form-input"
                />
              </div>
              <div className="modal-buttons">
                <button
                  type="button"
                  onClick={() => setShowAddUserForm(false)}
                  className="button secondary-button"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="button primary-button"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="main-content-grid">
        <div className="content-panel">
          <h2 className="panel-title">All Users</h2>
          <div className="role-filter-buttons">
            <button
              onClick={() => setCurrentRoleFilter('all')}
              className="button role-button"
            >
              All
            </button>
            <button
              onClick={() => setCurrentRoleFilter('admin')}
              className="button role-button"
            >
              Admin
            </button>
            <button
              onClick={() => setCurrentRoleFilter('viewer')}
              className="button role-button"
            >
              Viewer
            </button>
            <button
              onClick={() => setCurrentRoleFilter('editor')}
              className="button role-button"
            >
              Editor
            </button>
          </div>
          <div className="sort-buttons">
            <button
              onClick={() => setCurrentSortOrder('asc')}
              className="button sort-button"
            >
              Sort by Age (Asc)
            </button>
            <button
              onClick={() => setCurrentSortOrder('desc')}
              className="button sort-button"
            >
              Sort by Age (Desc)
            </button>
            <button
              onClick={() => setCurrentSortOrder('none')}
              className="button secondary-button"
            >
              No Sort
            </button>
          </div>
          <ul className="user-list">
            {allUser()}
          </ul>
        </div>

        <div className="content-panel">
          <h2 className="panel-title">Active Users</h2>
          <ul className="user-list">
            {activeUser()}
          </ul>
        </div>
      </div>

      <div className="content-panel">
        <h2 className="panel-title">Statistics</h2>
        {statistics()}
      </div>

      <div className="content-panel">
        <h2 className="panel-title">First 3 Users (Full Data)</h2>
        <ul className="user-full-data-list">
          {users.slice(0, 3).map((user) => (
            <li key={user.id} className="user-full-data-item">
              <strong>ID:</strong> {user.id} <br />
              <strong>Name:</strong> {user.name} <br />
              <strong>Age:</strong> {user.age} <br />
              <strong>Active:</strong> {user.active ? 'Yes' : 'No'} <br />
              <strong>Roles:</strong> {user.roles.join(', ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
