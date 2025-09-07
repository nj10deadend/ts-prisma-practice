import axios from 'axios';

const API_URL = 'http://localhost:3000/users';

const deleteUser = async(id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    console.log(`Deleted user ${id}:`, response.data);
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
  }
};

console.log('Starting to delete users...');

deleteUser(1);

