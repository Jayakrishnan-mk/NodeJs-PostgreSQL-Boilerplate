# Express Prisma App

This project is a boilerplate for a Node.js application using Express, PostgreSQL, and Prisma as the ORM. It provides a basic structure to get started with building RESTful APIs.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Folder Structure](#folder-structure)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/express-prisma-app.git
   ```

2. Navigate into the project directory:
   ```
   cd express-prisma-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up your environment variables:
   - Create a `.env` file in the root directory and add your database connection string and other necessary configurations.

5. Run the Prisma migrations to set up your database:
   ```
   npx prisma migrate dev --name init
   ```

6. Start the application:
   ```
   npm start
   ```

## Usage

Once the application is running, you can access the API endpoints defined in the `src/routes/index.js` file. Use tools like Postman or curl to interact with the API.

## Folder Structure

```
express-prisma-app
├── src
│   ├── app.js             # Entry point of the application
│   ├── controllers        # Contains business logic for routes
│   ├── routes             # Defines application routes
│   ├── prisma             # Contains Prisma schema
│   └── db.js             # Initializes Prisma client
├── package.json           # Project metadata and dependencies
├── .env                   # Environment variables
└── README.md              # Project documentation
```

## License

This project is licensed under the MIT License. See the LICENSE file for more details.