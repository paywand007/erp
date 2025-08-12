import axios from 'axios';

/* ========= Interfaces ========= */
export interface IUser {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface IPurchaseRequest {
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

export interface ICreatePurchaseRequest {
  title: string;
  description: string;
  amount: number;
  user_id: number;
}

/* ========= Axios instance ========= */
const API_BASE_URL =
  (import.meta as any)?.env?.VITE_API_BASE_URL ?? 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

/* ========= Connection check logging ========= */
api.interceptors.response.use(
  (response) => {
    console.log(
      `%c✅ API Connected Successfully`,
      'color: green; font-weight: bold;',
      `→ ${response.config.method?.toUpperCase()} ${response.config.url}`
    );
    return response;
  },
  (error) => {
    console.error(
      `%c❌ API Connection Failed`,
      'color: red; font-weight: bold;',
      error.config?.url || 'Unknown URL',
      '\nDetails:',
      error.message
    );
    return Promise.reject(error);
  }
);

/* ========= Services ========= */
export const userService = {
  getAllUsers: () => api.get<IUser[]>('/users'),
  getUser: (id: number) => api.get<IUser>(`/users/${id}`),
  createUser: (user: Omit<IUser, 'id' | 'created_at' | 'updated_at'>) =>
    api.post<IUser>('/users', { user }),
};

export const purchaseRequestService = {
  getAllPurchaseRequests: () => api.get<IPurchaseRequest[]>('/purchase_requests'),
  getPurchaseRequest: (id: number) => api.get<IPurchaseRequest>(`/purchase_requests/${id}`),
  createPurchaseRequest: (purchaseRequest: ICreatePurchaseRequest) =>
    api.post<IPurchaseRequest>('/purchase_requests', { purchase_request: purchaseRequest }),
  approvePurchaseRequest: (id: number, approvedById: number) =>
    api.patch<IPurchaseRequest>(`/purchase_requests/${id}/approve`, { approved_by_id: approvedById }),
  rejectPurchaseRequest: (id: number, approvedById: number) =>
    api.patch<IPurchaseRequest>(`/purchase_requests/${id}/reject`, { approved_by_id: approvedById }),
  deletePurchaseRequest: (id: number) => api.delete(`/purchase_requests/${id}`),
};
