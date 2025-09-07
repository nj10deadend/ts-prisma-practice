# NestJS + Prisma Starter

This is a starter repo for practicing a take-home assignment like Clipboard Health's.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run Prisma migration to create the database:
   ```bash
   npx prisma migrate dev --name init
   ```

3. Start the NestJS server:
   ```bash
   npm run start:dev
   ```

4. Open [http://localhost:3000/users](http://localhost:3000/users) to test.

## Your Task

1. Implement a service that fetches users from the API:
   - `https://jsonplaceholder.typicode.com/users`

2. Save the users into the database with Prisma.

3. Update the `/users` endpoint to return data from the database.
