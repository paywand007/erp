import React, { useState, useEffect } from 'react';
import { userService, purchaseRequestService } from './services/api';
import PurchaseRequestList from './components/PurchaseRequestList';
import PurchaseRequestForm from './components/PurchaseRequestForm';
import UserSelector from './components/UserSelector';
import './App.css';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
interface IUser {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  created_at: string;
  updated_at: string;
}

interface ICreatePurchaseRequest {
  title: string;
  description: string;
  amount: number;
  user_id: number;
}

interface IPurchaseRequestFormProps {
  currentUser: IUser;
  onRequestCreated: () => void;
}
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersResponse, purchaseRequestsResponse] = await Promise.all([
        userService.getAllUsers(),
        purchaseRequestService.getAllPurchaseRequests(),
      ]);
      
      setUsers(usersResponse.data);
      setPurchaseRequests(purchaseRequestsResponse.data);
      
      // Set first user as current user for demo purposes
      if (usersResponse.data.length > 0) {
        setCurrentUser(usersResponse.data[0]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseRequestCreated = () => {
    setShowForm(false);
    fetchData();
  };

  const handleStatusUpdate = () => {
    fetchData();
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>Purchase Request Management System</h1>
        <UserSelector 
          users={users} 
          currentUser={currentUser} 
          onUserChange={setCurrentUser} 
        />
      </header>

      <main className="main-content">
        <div className="actions">
          <button 
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Create New Request'}
          </button>
        </div>

        {showForm && currentUser && (
          <PurchaseRequestForm 
            currentUser={currentUser}
            onRequestCreated={handlePurchaseRequestCreated}
          />
        )}

        <PurchaseRequestList 
          purchaseRequests={purchaseRequests}
          currentUser={currentUser}
          onStatusUpdate={handleStatusUpdate}
        />
      </main>
    </div>
  );
}

export default App;