import { useCallback, useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api/api.js';

// All customer API calls live here, so the page only deals with the screen.
export default function useCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // READ
  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const { data } = await api.get('/customers');
      setCustomers(data.customers);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  // CREATE
  const addCustomer = async (values) => {
    const { data } = await api.post('/customers', values);
    setCustomers((list) => [data.customer, ...list]);
  };

  // UPDATE
  const updateCustomer = async (id, values) => {
    const { data } = await api.put(`/customers/${id}`, values);
    setCustomers((list) => list.map((item) => (item._id === id ? data.customer : item)));
  };

  // DELETE
  const removeCustomer = async (id) => {
    await api.delete(`/customers/${id}`);
    setCustomers((list) => list.filter((item) => item._id !== id));
  };

  return {
    customers,
    loading,
    loadError,
    loadCustomers,
    addCustomer,
    updateCustomer,
    removeCustomer,
  };
}
