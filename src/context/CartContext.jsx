import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

// Initial state
const initialState = {
  items: [],
  isLoading: false,
  error: null,
  total: 0,
  itemCount: 0
};

// Action types
const CART_ACTIONS = {
  LOAD_CART_START: 'LOAD_CART_START',
  LOAD_CART_SUCCESS: 'LOAD_CART_SUCCESS',
  LOAD_CART_FAILURE: 'LOAD_CART_FAILURE',
  ADD_ITEM_START: 'ADD_ITEM_START',
  ADD_ITEM_SUCCESS: 'ADD_ITEM_SUCCESS',
  ADD_ITEM_FAILURE: 'ADD_ITEM_FAILURE',
  UPDATE_ITEM_SUCCESS: 'UPDATE_ITEM_SUCCESS',
  REMOVE_ITEM_SUCCESS: 'REMOVE_ITEM_SUCCESS',
  CLEAR_CART_SUCCESS: 'CLEAR_CART_SUCCESS',
  CALCULATE_TOTALS: 'CALCULATE_TOTALS',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Helper function to calculate totals
const calculateTotals = (items) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { total, itemCount };
};

// Reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.LOAD_CART_START:
    case CART_ACTIONS.ADD_ITEM_START:
      return {
        ...state,
        isLoading: true,
        error: null
      };

    case CART_ACTIONS.LOAD_CART_SUCCESS:
      const { total, itemCount } = calculateTotals(action.payload);
      return {
        ...state,
        items: action.payload,
        total,
        itemCount,
        isLoading: false,
        error: null
      };

    case CART_ACTIONS.ADD_ITEM_SUCCESS: {
      const existingItemIndex = state.items.findIndex(
        item => item.id === action.payload.id
      );

      let updatedItems;
      if (existingItemIndex >= 0) {
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        updatedItems = [...state.items, action.payload];
      }

      const totals = calculateTotals(updatedItems);
      return {
        ...state,
        items: updatedItems,
        total: totals.total,
        itemCount: totals.itemCount,
        isLoading: false,
        error: null
      };
    }

    case CART_ACTIONS.UPDATE_ITEM_SUCCESS: {
      const updatedItems = state.items.map(item =>
        item.id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      const totals = calculateTotals(updatedItems);
      return {
        ...state,
        items: updatedItems,
        total: totals.total,
        itemCount: totals.itemCount,
        error: null
      };
    }

    case CART_ACTIONS.REMOVE_ITEM_SUCCESS: {
      const updatedItems = state.items.filter(
        item => item.id !== action.payload.productId
      );

      const totals = calculateTotals(updatedItems);
      return {
        ...state,
        items: updatedItems,
        total: totals.total,
        itemCount: totals.itemCount,
        error: null
      };
    }

    case CART_ACTIONS.CLEAR_CART_SUCCESS:
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0,
        error: null
      };

    case CART_ACTIONS.LOAD_CART_FAILURE:
    case CART_ACTIONS.ADD_ITEM_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload
      };

    case CART_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

// Create context
const CartContext = createContext();

// Cart provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { isAuthenticated } = useAuth();

  // Load cart when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      // Clear cart when user logs out
      dispatch({ type: CART_ACTIONS.CLEAR_CART_SUCCESS });
    }
  }, [isAuthenticated]);

  // Load cart function
  const loadCart = async () => {
    try {
      dispatch({ type: CART_ACTIONS.LOAD_CART_START });
      const response = await cartAPI.getCart();
      dispatch({
        type: CART_ACTIONS.LOAD_CART_SUCCESS,
        payload: response.data
      });
    } catch (error) {
      dispatch({
        type: CART_ACTIONS.LOAD_CART_FAILURE,
        payload: error.message
      });
    }
  };

  // Add item to cart
  const addToCart = async (product, quantity = 1) => {
    try {
      dispatch({ type: CART_ACTIONS.ADD_ITEM_START });
      await cartAPI.addToCart(product.id, quantity);
      
      dispatch({
        type: CART_ACTIONS.ADD_ITEM_SUCCESS,
        payload: {
          id: product.id,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
          selectedVariant: null
        }
      });
      
      return { success: true };
    } catch (error) {
      dispatch({
        type: CART_ACTIONS.ADD_ITEM_FAILURE,
        payload: error.message
      });
      return { success: false, error: error.message };
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      if (quantity <= 0) {
        return removeFromCart(productId);
      }

      await cartAPI.updateCartItem(productId, quantity);
      
      dispatch({
        type: CART_ACTIONS.UPDATE_ITEM_SUCCESS,
        payload: { productId, quantity }
      });
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      await cartAPI.removeFromCart(productId);
      
      dispatch({
        type: CART_ACTIONS.REMOVE_ITEM_SUCCESS,
        payload: { productId }
      });
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    try {
      await cartAPI.clearCart();
      dispatch({ type: CART_ACTIONS.CLEAR_CART_SUCCESS });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Get item quantity by product ID
  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  // Check if item is in cart
  const isInCart = (productId) => {
    return state.items.some(item => item.id === productId);
  };

  // Clear error function
  const clearError = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_ERROR });
  };

  // Get total price function
  const getTotalPrice = () => {
    return state.total;
  };

  // Get total items function
  const getTotalItems = () => {
    return state.itemCount;
  };

  const value = {
    ...state,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemQuantity,
    isInCart,
    clearError,
    loadCart,
    getTotalPrice,
    getTotalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export { CartContext };
export default CartProvider;