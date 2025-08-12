import React from 'react';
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

interface IPurchaseRequest {
  id: number;
  title: string;
  description: string;
  amount: string;
  status: 'pending' | 'approved' | 'rejected';
  user_id: number;
  requested_at: string;
  approved_at?: string;
  approved_by_id?: number;
  created_at: string;
  updated_at: string;
  user?: IUser;
  approved_by?: IUser;
}

interface IPurchaseRequestListProps {
  purchaseRequests: IPurchaseRequest[];
  currentUser: IUser | null;
  onStatusUpdate: () => void;
}

/* ========= Component ========= */
const PurchaseRequestList: React.FC<IPurchaseRequestListProps> = ({ 
  purchaseRequests, 
  currentUser, 
  onStatusUpdate 
}) => {
  const canApprove = currentUser?.role === 'manager' || currentUser?.role === 'admin';

  const handleApprove = async (requestId: number) => {
    if (!currentUser) return;
    
    try {
      await purchaseRequestService.approvePurchaseRequest(requestId, currentUser.id);
      onStatusUpdate();
    } catch (error) {
      console.error('Error approving request:', error);
    }
  };

  const handleReject = async (requestId: number) => {
    if (!currentUser) return;
    
    try {
      await purchaseRequestService.rejectPurchaseRequest(requestId, currentUser.id);
      onStatusUpdate();
    } catch (error) {
      console.error('Error rejecting request:', error);
    }
  };

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(parseFloat(amount));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="purchase-request-list">
      <h2>Purchase Requests</h2>
      
      {purchaseRequests.length === 0 ? (
        <p>No purchase requests found.</p>
      ) : (
        <div className="request-grid">
          {purchaseRequests.map((request) => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <h3>{request.title}</h3>
                <span className={`status ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>
              
              <div className="request-details">
                <p><strong>Amount:</strong> {formatCurrency(request.amount)}</p>
                <p><strong>Requested by:</strong> {request.user?.name}</p>
                <p><strong>Requested on:</strong> {formatDate(request.requested_at)}</p>
                
                {request.description && (
                  <p><strong>Description:</strong> {request.description}</p>
                )}
                
                {request.approved_by && (
                  <p><strong>Approved by:</strong> {request.approved_by.name}</p>
                )}
                
                {request.approved_at && (
                  <p><strong>Approved on:</strong> {formatDate(request.approved_at)}</p>
                )}
              </div>
              
              {canApprove && request.status === 'pending' && (
                <div className="request-actions">
                  <button 
                    onClick={() => handleApprove(request.id)}
                    className="btn btn-approve"
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => handleReject(request.id)}
                    className="btn btn-reject"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PurchaseRequestList;
