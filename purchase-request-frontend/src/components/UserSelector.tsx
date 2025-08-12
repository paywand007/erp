import React from 'react';

/* ========= Interfaces ========= */
interface IUser {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  created_at: string;
  updated_at: string;
}

interface IUserSelectorProps {
  users: IUser[];
  currentUser: IUser | null;
  onUserChange: (user: IUser) => void;
}

/* ========= Component ========= */
const UserSelector: React.FC<IUserSelectorProps> = ({ users, currentUser, onUserChange }) => {
  return (
    <div className="user-selector">
      <label htmlFor="user-select">Current User: </label>
      <select
        id="user-select"
        value={currentUser?.id || ''}
        onChange={(e) => {
          const selectedUser = users.find(
            (user) => user.id === parseInt(e.target.value)
          );
          if (selectedUser) onUserChange(selectedUser);
        }}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} ({user.role})
          </option>
        ))}
      </select>
    </div>
  );
};

export default UserSelector;
