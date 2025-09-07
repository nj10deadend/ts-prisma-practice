"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = require("axios");
const API_URL = 'https://localhost:3000/api/users';
const deleteUser = async (id) => {
    try {
        const response = await axios_1.default.delete(`${API_URL}/${id}`);
        console.log(`Deleted user ${id}:`, response.data);
    }
    catch (error) {
        console.error(`Error deleting user ${id}:`, error);
    }
};
console.log('Starting to delete users...');
deleteUser(1);
//# sourceMappingURL=index.js.map