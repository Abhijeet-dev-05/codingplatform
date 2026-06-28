# Google OAuth Technical Documentation

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      Frontend (React + Redux)                    │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ GoogleOAuthProvider (main.jsx)                           │   │
│  │  └─ Wraps entire app with Google OAuth context          │   │
│  │     - VITE_GOOGLE_CLIENT_ID from environment            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Login/SignUp Pages                                       │   │
│  │  ├─ GoogleLogin Component (from @react-oauth/google)    │   │
│  │  │  └─ Returns: credential (JWT from Google)            │   │
│  │  ├─ handleGoogleSuccess() callback                      │   │
│  │  │  └─ Dispatches: googleAuthUser(token)               │   │
│  │  └─ handleGoogleError() callback                        │   │
│  │     └─ Logs error                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Redux - authSlice.js                                     │   │
│  │  └─ googleAuthUser(token) Thunk:                        │   │
│  │     POST /user/google-auth { googleToken: token }      │   │
│  │     Returns: user object                                 │   │
│  │     Updates Redux state: isAuthenticated, user          │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            ↓
                    HTTP POST with token
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                     Backend (Node.js + Express)                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ POST /user/google-auth (routes/userAuth.js)             │   │
│  │  └─ Imports googleAuth controller                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                            ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ googleAuth() Controller (controllers/googleAuth.js)      │   │
│  │  ├─ Extract googleToken from request                    │   │
│  │  ├─ Call verifyGoogleToken(token)                       │   │
│  │  │  └─ Uses google-auth-library to verify              │   │
│  │  │     - Validates signature                           │   │
│  │  │     - Checks audience (GOOGLE_CLIENT_ID)            │   │
│  │  │     Returns: payload { sub, email, name, picture }  │   │
│  │  ├─ Check if user exists in DB                         │   │
│  │  │  └─ Query: { googleId } or { emailId }              │   │
│  │  ├─ If user exists:                                     │   │
│  │  │  └─ Update: googleId, authProvider, profilePicture  │   │
│  │  ├─ If not exists:                                      │   │
│  │  │  └─ Create: new user with googleId, authProvider    │   │
│  │  ├─ Generate JWT token                                  │   │
│  │  │  └─ Payload: _id, role, emailId                     │   │
│  │  │     Expires: 1 hour (60*60 seconds)                 │   │
│  │  ├─ Set HTTP cookie with JWT                           │   │
│  │  │  └─ httpOnly: true, sameSite: strict               │   │
│  │  └─ Return: user object + success message              │   │
│  └──────────────────────────────────────────────────────────┘   │
│                            ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ MongoDB User Document                                    │   │
│  │  {                                                        │   │
│  │    _id: ObjectId,                                       │   │
│  │    firstName: "John",                                   │   │
│  │    emailId: "john@google.com",                         │   │
│  │    googleId: "unique_google_sub_id",                  │   │
│  │    profilePicture: "https://...",                      │   │
│  │    authProvider: "google",                             │   │
│  │    password: null, (optional for OAuth)                │   │
│  │    role: "user",                                        │   │
│  │    createdAt: timestamp,                               │   │
│  │    updatedAt: timestamp                                │   │
│  │  }                                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            ↓
                  HTTP Response with user
                   + JWT Cookie + user obj
                            ↓
        Frontend receives response and updates Redux state
```

## API Endpoint Details

### POST /user/google-auth

**Purpose:** Authenticate user with Google OAuth token

**Request:**
```json
{
  "googleToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ..."
}
```

**Response (Success - 200):**
```json
{
  "user": {
    "firstName": "John Doe",
    "emailId": "john@gmail.com",
    "_id": "507f1f77bcf86cd799439011",
    "role": "user",
    "profilePicture": "https://lh3.googleusercontent.com/..."
  },
  "message": "Google authentication successful"
}
```

**Response (Error - 401):**
```json
{
  "message": "Invalid Google token" / "Authentication failed"
}
```

**Headers Sent:**
- Cookie: `token=<jwt_token>`; HttpOnly; SameSite=strict

## Database Schema Changes

### User Model Updates

```javascript
{
  // Existing fields
  firstName: String (required),
  lastName: String,
  emailId: String (required, unique),
  age: Number,
  role: String (enum: ["user", "admin"]),
  problemSolved: [ObjectId],
  
  // NEW OAUTH FIELDS
  password: String (required: false, now optional),
  googleId: String (unique: true, sparse: true),
  profilePicture: String,
  authProvider: String (enum: ["local", "google"], default: "local"),
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

**Key Changes:**
- `password`: Changed from required to optional (for OAuth users)
- `googleId`: New field, unique and sparse (allows null for non-OAuth users)
- `profilePicture`: New field to store Google profile picture URL
- `authProvider`: New field to track authentication method

## Token Flow

### Google OAuth Token Generation (Client-Side)
```
1. User clicks Google Sign-In button
2. Google OAuth popup appears
3. User authenticates with Google account
4. Google generates ID Token (JWT)
   - Signed with Google's private key
   - Contains: sub (unique ID), email, name, picture, etc.
   - Expires: Usually 1 hour
5. Token sent to frontend callback
```

### Backend JWT Token Generation
```
1. Backend receives Google ID Token
2. Verifies token signature using Google's public key
3. Extracts payload (sub, email, name, picture)
4. Creates/updates user in MongoDB
5. Generates new JWT token for session
   - Payload: { _id, role, emailId }
   - Secret: process.env.JWT_KEY
   - Expires: 60 * 60 seconds (1 hour)
6. Sets as HttpOnly cookie for security
7. Sends to frontend
```

### Subsequent Requests
```
1. Frontend sends requests with JWT in cookie
2. Middleware decodes JWT (userMiddleware.js)
3. Verifies signature using JWT_KEY
4. Extracts user info from payload
5. Attaches user to request object
6. Proceeds with request
```

## Authentication Methods Comparison

| Feature | Email/Password | Google OAuth |
|---------|-----------------|--------------|
| User Registration | Manual form | Automatic |
| Password Required | Yes | No (optional) |
| Password Hashing | Bcrypt | N/A |
| Profile Picture | User upload | Auto from Google |
| Session Token | JWT | JWT |
| Cookie | Sent | Sent |
| Refresh Token | Can implement | Not needed (1 hour) |

## Security Implementation

### 1. **Token Verification**
```javascript
const ticket = await googleClient.verifyIdToken({
  idToken: token,
  audience: process.env.GOOGLE_CLIENT_ID,
});
// Verifies:
// - Signature matches Google's key
// - Audience matches expected client ID
// - Not expired
// - Not tampered with
```

### 2. **HttpOnly Cookies**
```javascript
res.cookie("token", jwtToken, { 
  maxAge: 60 * 60 * 1000,
  httpOnly: true,  // Not accessible via JavaScript
  sameSite: "strict"  // CSRF protection
});
```

### 3. **Environment Variables**
- `GOOGLE_CLIENT_ID` - Not hardcoded, from environment
- `JWT_KEY` - Never exposed in code

### 4. **Database Constraints**
- `googleId`: unique, sparse (prevents duplicates)
- `emailId`: unique (prevents duplicate emails)

## Error Handling

### Frontend
```javascript
.addCase(googleAuthUser.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;  // Error message
  state.isAuthenticated = false;
  state.user = null;
})
```

### Backend
```javascript
try {
  // Token verification
  // User operations
} catch (error) {
  res.status(401).json({ 
    message: error.message 
  });
}
```

### Common Errors
- "Invalid Google token" - Signature or audience mismatch
- "Authentication failed" - Generic catch-all
- "User not found" - Database query failed

## Configuration Requirements

### Environment Variables

**Backend (.env)**
```
GOOGLE_CLIENT_ID=abc123.apps.googleusercontent.com
```

**Frontend (.env.local)**
```
VITE_GOOGLE_CLIENT_ID=abc123.apps.googleusercontent.com
```

**Must Match:** Both must have the same Client ID from Google Console

### Google Cloud Console Setup

1. Create OAuth 2.0 credentials (Web application)
2. Authorized redirect URIs:
   - http://localhost:3000
   - http://localhost:5173
   - Your production domain
3. Authorized JavaScript origins:
   - http://localhost
   - Your production domain

## Performance Considerations

### Token Verification
- **Time:** ~100-200ms (requires external validation)
- **Caching:** Could cache Google public keys locally
- **Optimization:** Verify once per request, not per operation

### User Lookup
- **Database Query:** Fast (indexed emailId and googleId)
- **Time:** ~5-10ms
- **Optimization:** Could cache user data in Redis

### Session Management
- **JWT Validation:** Fast (local verification)
- **Time:** ~1-2ms
- **Optimization:** Already optimized

## Deployment Checklist

- [ ] Google Console: Add production domain to authorized origins
- [ ] Backend: Set GOOGLE_CLIENT_ID in production environment
- [ ] Frontend: Set VITE_GOOGLE_CLIENT_ID in production
- [ ] SSL/HTTPS: Enable for secure cookies
- [ ] Database: Ensure MongoDB connection is secure
- [ ] Monitoring: Set up logging for OAuth errors
- [ ] Backup: Regular database backups
- [ ] Rate Limiting: Consider implementing on /user/google-auth

## Future Enhancements

1. **Refresh Token** - Implement longer sessions without re-login
2. **Social Media** - Add Facebook, GitHub, Apple sign-in
3. **Account Linking** - Link Google account to existing email account
4. **Profile Sync** - Periodically update profile from Google
5. **Custom Claims** - Add domain-specific data to JWT
6. **Two-Factor Authentication** - Add extra security layer
7. **Audit Logging** - Track all authentication events
