import React, { useState } from 'react';
import { purchaseRequestService } from '../services/api';

/* ========= Interfaces ========= */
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

/* ========= Component ========= */
const PurchaseRequestForm: React.FC<IPurchaseRequestFormProps> = ({ 
  currentUser, 
  onRequestCreated 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const purchaseRequest: ICreatePurchaseRequest = {
        title: formData.title,
        description: formData.description,
        amount: parseFloat(formData.amount),
        user_id: currentUser.id,
      };

      await purchaseRequestService.createPurchaseRequest(purchaseRequest);
      onRequestCreated();
      setFormData({ title: '', description: '', amount: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error creating purchase request');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="purchase-request-form">
      <h2>Create New Purchase Request</h2>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($):</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Creating...' : 'Create Request'}
        </button>
      </form>
    </div>
  );
};

export default PurchaseRequestForm;
