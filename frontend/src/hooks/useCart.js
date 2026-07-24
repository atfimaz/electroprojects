import { useCallback, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';

export function useCart() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const [adding, setAdding] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['cart', user?.id],
    queryFn: async () => {
      const { data: res } = await api.get('/cart');
      return res.cart;
    },
    enabled: Boolean(user),
  });

  const itemCount = data?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['cart'] });

  const addToCart = useCallback(async (productId, quantity = 1) => {
    if (!user) return { success: false, needsAuth: true };

    setAdding(true);
    try {
      await api.post('/cart/add', { productId, quantity });
      await invalidate();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to add to cart' };
    } finally {
      setAdding(false);
    }
  }, [user, queryClient]);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    try {
      await api.put(`/cart/items/${itemId}`, { quantity });
      await invalidate();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to update quantity' };
    }
  }, [queryClient]);

  const removeItem = useCallback(async (itemId) => {
    try {
      await api.delete(`/cart/items/${itemId}`);
      await invalidate();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to remove item' };
    }
  }, [queryClient]);

  const clearCart = useCallback(async () => {
    try {
      await api.delete('/cart/clear');
      await invalidate();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to clear cart' };
    }
  }, [queryClient]);

  const applyCoupon = useCallback(async (code) => {
    try {
      const { data: res } = await api.post('/cart/coupon', { code });
      await invalidate();
      return { success: true, cart: res.cart };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Invalid coupon' };
    }
  }, [queryClient]);

  useEffect(() => {
    if (!user) queryClient.removeQueries({ queryKey: ['cart'] });
  }, [user, queryClient]);

  return { cart: data, itemCount, isLoading, adding, addToCart, updateQuantity, removeItem, clearCart, applyCoupon, refetch };
}
