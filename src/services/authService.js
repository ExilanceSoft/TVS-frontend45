// services/authService.js
import axiosInstance from 'axiosInstance';

const AUTH_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  PERMISSIONS: 'userPermissions',
  ROLE: 'userRole'
};

export const authService = {
  // Get stored user info
  getStoredAuthInfo: () => {
    return {
      token: localStorage.getItem(AUTH_KEYS.TOKEN),
      user: JSON.parse(localStorage.getItem(AUTH_KEYS.USER) || 'null'),
      permissions: JSON.parse(localStorage.getItem(AUTH_KEYS.PERMISSIONS) || '[]'),
      role: localStorage.getItem(AUTH_KEYS.ROLE) || ''
    };
  },

  // Fetch fresh user data from server
  fetchCurrentUser: async () => {
    try {
      const response = await axiosInstance.get('/auth/me');
      if (response.data.success) {
        const { user } = response.data;
        const userRole = user.roles && user.roles.length > 0 ? user.roles[0].name : '';
        
        // Update localStorage with fresh data
        localStorage.setItem(AUTH_KEYS.USER, JSON.stringify(user));
        localStorage.setItem(AUTH_KEYS.PERMISSIONS, JSON.stringify(user.permissions || []));
        localStorage.setItem(AUTH_KEYS.ROLE, userRole);
        
        return {
          user,
          permissions: user.permissions || [],
          role: userRole
        };
      }
      throw new Error('Failed to fetch user data');
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Fallback to stored data if API fails
      return authService.getStoredAuthInfo();
    }
  },

  // Clear auth data
  clearAuthData: () => {
    Object.values(AUTH_KEYS).forEach(key => localStorage.removeItem(key));
  }
};