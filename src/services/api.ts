import { User, ListItem } from '../types';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * API service that fetches real user data from JSONPlaceholder
 */
export const apiService = {
  async fetchUsers(): Promise<User[]> {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error('Failed to fetch users from server');
    }
    
    const users: User[] = await response.json();
    return users;
  },

  transformUsersToListItems(users: User[]): ListItem[] {
    return users.map(user => ({
      id: user.id.toString(),
      title: user.name,
      description: `${user.email} • ${user.company.name}`,
      liked: false,
    }));
  },
};