# CRUD Application with MongoDB

A full-stack CRUD (Create, Read, Update, Delete) application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- ✅ **Create** new items with name, description, price, category, quantity, and stock status
- ✅ **Read** all items with search and filter functionality
- ✅ **Update** existing items with real-time form validation
- ✅ **Delete** items with confirmation dialog
- ✅ Responsive design for mobile and desktop
- ✅ Real-time statistics (total items, total value)
- ✅ Search functionality across multiple fields
- ✅ Clean and modern UI with animations

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - Functionality
- **Font Awesome** - Icons

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd crud-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up MongoDB**
- Install MongoDB locally or use MongoDB Atlas
- Create a database named `crudapp`

4. **Environment variables**
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/crudapp
PORT=5000
```

5. **Start the application**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

6. **Access the application**
Open your browser and navigate to `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## API Request/Response Examples

### Create Item
```json
POST /api/items
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "quantity": 10,
  "inStock": true
}
```

### Response
```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "_id": "1234567890",
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "category": "Electronics",
    "quantity": 10,
    "inStock": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Project Structure

```
crud-app/
├── public/
│   ├── index.html      # Main HTML file
│   ├── style.css       # CSS styles
│   └── script.js       # Frontend JavaScript
├── models/
│   └── Item.js         # MongoDB schema
├── routes/
│   └── items.js        # API routes
├── .env                # Environment variables
├── package.json        # Dependencies
├── server.js          # Express server
└── README.md          # Documentation
```

## Usage

1. **Adding Items**: Fill out the form and click "Add Item"
2. **Viewing Items**: All items are displayed in a grid layout
3. **Editing Items**: Click the "Edit" button on any item card
4. **Deleting Items**: Click the "Delete" button (with confirmation)
5. **Searching**: Use the search bar to filter items by name, description, or category

## Development

### Adding New Fields
To add new fields to items:
1. Update the `Item.js` model
2. Update the frontend forms in `index.html`
3. Update the JavaScript handlers in `script.js`

### Styling
The application uses CSS Grid and Flexbox for responsive design. Colors and themes can be customized in `style.css`.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check the connection string in `.env`
- Verify MongoDB is accessible on the specified port

### Port Already in Use
- Change the PORT in `.env` file
- Kill the process using the port: `lsof -ti:5000 | xargs kill`

### CORS Issues
- Ensure the CORS middleware is properly configured in `server.js`
- Check if the frontend is making requests to the correct API endpoint

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is open source and available under the [MIT License](LICENSE).
