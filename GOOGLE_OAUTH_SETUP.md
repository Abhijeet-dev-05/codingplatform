# Google OAuth Setup Guide

This guide walks you through setting up Google Sign-In/Sign-Up for your LeetCode-like application.

## Prerequisites

- Google Cloud Console account
- Node.js and npm installed
- Both frontend and backend projects

## Step 1: Create Google OAuth Credentials

### 1.1 Go to Google Cloud Console
- Navigate to [Google Cloud Console](https://console.cloud.google.com/)
- Create a new project or select an existing one
- Enable the Google+ API

### 1.2 Create OAuth 2.0 Credentials
1. Go to **APIs & Services** > **Credentials**
2. Click **+ Create Credentials** > **OAuth client ID**
3. If prompted, configure the OAuth consent screen first:
   - Choose **External** user type
   - Fill in the required fields:
     - App name
     - User support email
     - Developer contact information
4. For the OAuth client ID, select **Web application**
5. Add Authorized redirect URIs:
   - `http://localhost:3000` (for local development)
   - `http://localhost:5173` (for Vite frontend)
   - Your production domain (when deployed)
6. Copy the **Client ID** - you'll need this

## Step 2: Backend Configuration

### 2.1 Update Environment Variables

Create or update `.env` file in the Backend folder:

```env
# Database
MONGODB_URI=your_mongodb_uri
PORT=5000

# JWT
JWT_KEY=your_jwt_secret_key

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id

# Other existing variables
REDIS_URL=your_redis_url
```

### 2.2 Install Dependencies

The `google-auth-library` package has already been added to `package.json`. If not installed yet:

```bash
cd Backend
npm install
```

### 2.3 Backend Files Already Updated
- ✅ `src/models/user.js` - Updated to support OAuth fields
- ✅ `src/controllers/googleAuth.js` - Created with Google authentication logic
- ✅ `src/routes/userAuth.js` - Added `/user/google-auth` endpoint

## Step 3: Frontend Configuration

### 3.1 Update Environment Variables

Create `.env.local` file in the Frontend folder:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_API_BASE_URL=http://localhost:5000
```

### 3.2 Install Dependencies

The `@react-oauth/google` package has already been added to `package.json`. If not installed yet:

```bash
cd Frontend
npm install
```

### 3.3 Frontend Files Already Updated
- ✅ `src/main.jsx` - Wrapped with GoogleOAuthProvider
- ✅ `src/authSlice.js` - Added `googleAuthUser` thunk
- ✅ `src/pages/Login.jsx` - Added Google login button
- ✅ `src/pages/SignUp.jsx` - Added Google signup button

## Step 4: Running the Application

### 4.1 Start Backend
```bash
cd Backend
npm run dev
```
Backend will run on `http://localhost:5000`

### 4.2 Start Frontend
```bash
cd Frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

## Step 5: Testing Google Auth

1. Open http://localhost:5173 in your browser
2. Go to the Login or Sign Up page
3. Click the **"Sign in with Google"** button
4. Complete the Google sign-in process
5. You should be authenticated and redirected to the home page

## How It Works

### Flow Diagram
```
User clicks Google Login
        ↓
Google OAuth consent screen
        ↓
Google returns ID Token
        ↓
Frontend sends ID Token to backend
        ↓
Backend verifies token with Google
        ↓
Backend checks/creates user in DB
        ↓
Backend returns JWT token
        ↓
User is authenticated
```

### Key Components

#### Backend
- **`/user/google-auth`** - POST endpoint that verifies Google tokens
- **`googleAuth.js`** - Handles token verification and user creation/login

#### Frontend
- **`googleAuthUser` thunk** - Redux async action for Google authentication
- **`GoogleLogin` component** - UI button for sign-in
- **`main.jsx`** - GoogleOAuthProvider wrapper

## Troubleshooting

### "Invalid Google token" Error
- Ensure `GOOGLE_CLIENT_ID` in backend `.env` matches your Google Client ID
- Check that the token is being sent correctly from frontend

### CORS Issues
- Verify that your backend has CORS enabled
- Ensure frontend URL is in Google Console authorized domains

### "Google login failed" Message
- Check browser console for errors
- Verify `VITE_GOOGLE_CLIENT_ID` in frontend `.env.local` is correct
- Make sure GoogleOAuthProvider is wrapping your app

### User Not Found After Login
- Database connection might be down
- Check MongoDB connection string
- Verify user model has required fields

## Security Notes

1. **Never commit `.env` files** - Use `.env.example` instead
2. **Use HTTPS in production** - Google OAuth requires secure connections
3. **Store secrets securely** - Use environment variables, not hardcoded values
4. **Validate tokens on backend** - Always verify Google tokens server-side
5. **Use httpOnly cookies** - Already implemented in `googleAuth.js`

## Production Deployment

Before deploying to production:

1. Update Google Console authorized redirect URIs with your domain
2. Update `.env` with production values
3. Use a production database (not localhost)
4. Enable HTTPS/SSL certificate
5. Set `sameSite: 'strict'` for cookies in production

## Additional Resources

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [@react-oauth/google Documentation](https://www.npmjs.com/package/@react-oauth/google)
- [Google Auth Library for Node.js](https://github.com/googleapis/google-auth-library-nodejs)

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Google Cloud Console settings
3. Check browser console for error messages
4. Verify all environment variables are set correctly
