# MongoDB Setup Guide

## Using MongoDB Compass (GUI)

### Connection String for MongoDB Compass

1. **Open MongoDB Compass**
2. **Connection String**: `mongodb://localhost:27017`
3. Click **Connect**

### Create Database

1. After connecting, click **"Create Database"**
2. **Database Name**: `ats_resume_analyzer`
3. **Collection Name**: (leave empty or use `users` - collections will be created automatically)
4. Click **Create Database**

### Verify Connection

The database will be created automatically when you run the backend server, but you can verify it exists in MongoDB Compass.

## Using Command Line

### Start MongoDB Service

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start manually:
net start MongoDB
```

**Mac/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
# Or
brew services start mongodb-community
```

### Connect via MongoDB Shell

```bash
mongosh
# or
mongo
```

## Environment Variable

In your `backend/.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer
```

This will:
- Connect to MongoDB on localhost, port 27017
- Use database name: `ats_resume_analyzer`
- Create the database automatically if it doesn't exist

## Seed Data

After setting up MongoDB, run the seed script to populate initial data:

```bash
cd backend
npm run seed
```

This will create:
- Admin user (admin@example.com / admin123)
- Recruiter user (recruiter@example.com / recruiter123)
- Regular user (user@example.com / user123)
- 4 sample job postings

## MongoDB Atlas (Cloud Alternative)

If you prefer cloud MongoDB:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string (looks like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ats_resume_analyzer?retryWrites=true&w=majority
   ```
5. Update `MONGODB_URI` in `.env` file

## Troubleshooting

### MongoDB not running
- Check if MongoDB service is running
- Verify port 27017 is not blocked
- Check MongoDB logs for errors

### Connection refused
- Ensure MongoDB is installed and running
- Check firewall settings
- Verify connection string is correct

### Database not created
- The database will be created automatically on first connection
- Check MongoDB Compass to verify database exists

