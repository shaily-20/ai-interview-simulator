import React, { createContext, useReducer, useEffect, useCallback } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext(null);

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: null };
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null,
      };
    case 'AUTH_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'USER_SET':
      return { ...state, user: action.payload, loading: false };
    case 'LOGOUT':
      return { ...state, user: null, token: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    if (state.token) localStorage.setItem('token', state.token);
    else localStorage.removeItem('token');
  }, [state.token]);

  useEffect(() => {
    if (!state.token) return;
    authService
      .fetchMe()
      .then((res) => dispatch({ type: 'USER_SET', payload: res.user }))
      .catch(() => dispatch({ type: 'LOGOUT' }));
  }, [state.token]);

  const login = useCallback(async (email, password) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const res = await authService.login(email, password);
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: { user: res.user, token: res.token },
      });
    } catch (e) {
      dispatch({ type: 'AUTH_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  const register = useCallback(async (payload) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const res = await authService.register(payload);
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: { user: res.user, token: res.token },
      });
    } catch (e) {
      dispatch({ type: 'AUTH_ERROR', payload: e.message });
      throw e;
    }
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const value = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
