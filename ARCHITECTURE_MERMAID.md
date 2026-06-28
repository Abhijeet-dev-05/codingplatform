# LeetCode Platform - Complete Architecture Diagram

> **Single Comprehensive Diagram covering Full System Architecture with Complete Data Flow**

```mermaid
flowchart TD
    classDef user fill:#fbbf24,color:black,font-weight:bold,stroke:#d97706,stroke-width:2px
    classDef frontend fill:#61dafb,color:black,font-weight:bold,stroke:#0284c7,stroke-width:2px
    classDef routing fill:#a78bfa,color:white,font-weight:bold,stroke:#7c3aed,stroke-width:2px
    classDef middleware fill:#f87171,color:white,font-weight:bold,stroke:#dc2626,stroke-width:2px
    classDef controller fill:#68a063,color:white,font-weight:bold,stroke:#4d7c47,stroke-width:2px
    classDef database fill:#10b981,color:white,font-weight:bold,stroke:#059669,stroke-width:2px
    classDef cache fill:#14b8a6,color:white,font-weight:bold,stroke:#0d9488,stroke-width:2px
    classDef external fill:#f97316,color:white,font-weight:bold,stroke:#ea580c,stroke-width:2px
    classDef decision fill:#fcd34d,color:black,font-weight:bold,stroke:#f59e0b,stroke-width:2px
    classDef endpoint fill:#ec4899,color:white,font-weight:bold,stroke:#be185d,stroke-width:2px
    
    Start["👤 USER<br/>React Frontend<br/>Port 5173"]:::user
    
    Start --> Action{Select Action}:::decision
    
    %% 1. AUTHENTICATION FLOW
    Action -->|Login/SignUp| AuthUI["📱 Auth Page<br/>Form Input"]:::frontend
    AuthUI --> AuthAPI["🔄 Axios POST<br/>/user/login<br/>or /user/register"]:::frontend
    AuthAPI --> AuthRoute["🛣️ Express Router<br/>userAuth.js"]:::routing
    AuthRoute --> AuthMiddle["🔐 Middleware<br/>• Zod Validation<br/>• Input Sanitization"]:::middleware
    AuthMiddle --> AuthCtrl["⚙️ Controller<br/>userAuthenticate<br/>• Hash Password<br/>• Verify Credentials"]:::controller
    AuthCtrl --> UserDB["💾 MongoDB<br/>users collection<br/>Query/Insert"]:::database
    UserDB --> TokenGen["🔑 Generate JWT<br/>Payload: userId, role"]:::controller
    TokenGen --> CookieSet["🍪 Set HttpOnly Cookie<br/>SameSite=Strict<br/>Secure Flag"]:::cache
    CookieSet --> AuthResp["✅ Send Response<br/>User + Token Data"]:::controller
    AuthResp --> ReduxAuth["📊 Redux Store<br/>authSlice Update<br/>Save: token, user, role"]:::frontend
    ReduxAuth --> UIAuth["🎨 Dashboard Page"]:::frontend
    
    %% 2. PROBLEM BROWSING FLOW
    Action -->|Browse Problems| ProbUI["📚 Problem List<br/>Search/Filter/Sort"]:::frontend
    ProbUI --> ProbAPI["🔄 Axios GET<br/>/problem/getAllProblems"]:::frontend
    ProbAPI --> ProbRoute["🛣️ Express Router<br/>problemCreator.js"]:::routing
    ProbRoute --> TokenCheck["🔐 Middleware<br/>• JWT Verify<br/>• Redis Blacklist Check<br/>• Role Validate"]:::middleware
    TokenCheck --> ProbCtrl["⚙️ Controller<br/>userProblem<br/>• Check Redis Cache<br/>• Query MongoDB"]:::controller
    ProbCtrl --> CacheHit{Cache<br/>Hit?}:::decision
    CacheHit -->|Yes| ReturnCache["📦 Return Cached<br/>Problem List"]:::cache
    CacheHit -->|No| QueryDB["💾 MongoDB<br/>problems collection<br/>Find All"]:::database
    QueryDB --> SetCache["💨 Store in Redis<br/>TTL: 1 Hour"]:::cache
    SetCache --> ReturnCache
    ReturnCache --> ProbResp["✅ Send Response<br/>Problem Array"]:::controller
    ProbResp --> ReduxProb["📊 Redux Store<br/>problemsSlice"]:::frontend
    ReduxProb --> UIProbList["🎨 Render Problem<br/>List Component"]:::frontend
    
    %% 3. CODE SUBMISSION FLOW
    Action -->|Solve Problem| EditorUI["💻 Monaco Editor<br/>Write Code"]:::frontend
    EditorUI --> CodeValidate["✔️ Frontend Check<br/>Language & Syntax"]:::frontend
    CodeValidate --> SubmitAPI["🔄 Axios POST<br/>/submission/submit/:id"]:::frontend
    SubmitAPI --> SubmitRoute["🛣️ Express Router<br/>submit.js"]:::routing
    SubmitRoute --> SubmitMiddle["🔐 Middleware<br/>• JWT Verify<br/>• Redis Blacklist<br/>• Zod Schema<br/>• Role Check"]:::middleware
    SubmitMiddle --> SubmitCtrl["⚙️ Controller<br/>userSubmission<br/>• Validate Code<br/>• Run Tests"]:::controller
    SubmitCtrl --> Judge0["⚡ Judge0 API<br/>Execute Code<br/>vs Hidden Test Cases"]:::external
    Judge0 --> TestResult{All Tests<br/>Pass?}:::decision
    TestResult -->|PASS| SaveSuccess["💾 MongoDB<br/>submissions collection<br/>Insert: code, runtime<br/>verdict: ACCEPTED"]:::database
    TestResult -->|FAIL| SaveFail["💾 MongoDB<br/>submissions<br/>verdict: WRONG_ANSWER"]:::database
    SaveSuccess --> UpdateUser["📝 Update User<br/>problemSolved Array<br/>Add Problem ID"]:::controller
    UpdateUser --> UserUpdate["💾 MongoDB<br/>users collection<br/>Update"]:::database
    SaveFail --> SubmitResp
    SaveSuccess --> SubmitResp["✅ Send Response<br/>Verdict + Runtime"]:::controller
    SubmitResp --> ReduxSub["📊 Redux Update<br/>User Progress"]:::frontend
    ReduxSub --> UIResult["🎨 Show Result<br/>Accepted/Rejected"]:::frontend
    
    %% 4. AI DOUBT SOLVING FLOW
    Action -->|Ask AI Question| ChatUI["💬 Chat Interface<br/>Type Question"]:::frontend
    ChatUI --> ChatAPI["🔄 Axios POST<br/>/ai/solveDoubt"]:::frontend
    ChatAPI --> ChatRoute["🛣️ Express Router<br/>aiChatting.js"]:::routing
    ChatRoute --> ChatMiddle["🔐 Middleware<br/>JWT Verify"]:::middleware
    ChatMiddle --> ChatCtrl["⚙️ Controller<br/>solveDoubt<br/>• Get Problem Context<br/>• Build Prompt"]:::controller
    ChatCtrl --> GroqAPI["🧠 Groq LLaMA API<br/>Process Question<br/>Generate Hint/Explanation<br/>❌ Refuses Full Code"]:::external
    GroqAPI --> FormatResp["📝 Format Safe<br/>Response"]:::controller
    FormatResp --> SaveChat["💾 MongoDB<br/>chatHistory<br/>collection<br/>Save Q&A"]:::database
    SaveChat --> ChatResp["✅ Send Response<br/>AI Answer"]:::controller
    ChatResp --> ReduxChat["📊 Redux Update<br/>Chat Messages"]:::frontend
    ReduxChat --> UIChat["🎨 Render Chat<br/>Message"]:::frontend
    
    %% 5. ADMIN PROBLEM CREATION FLOW
    Action -->|Admin: Create Problem| AdminUI["🛠️ Admin Form<br/>Problem Details<br/>Test Cases"]:::frontend
    AdminUI --> RoleCheck["⚠️ Check: Is Admin?"]:::decision
    RoleCheck -->|Not Admin| Deny["❌ Access Denied"]:::external
    RoleCheck -->|Admin| AdminAPI["🔄 Axios POST<br/>/problem/create"]:::frontend
    AdminAPI --> AdminRoute["🛣️ Express Router<br/>problemCreator.js"]:::routing
    AdminRoute --> AdminMiddle["🔐 Middleware<br/>JWT Verify<br/>Role: ADMIN<br/>Zod Validation"]:::middleware
    AdminMiddle --> AdminCtrl["⚙️ Controller<br/>adminController<br/>• Parse Input<br/>• Test Cases"]:::controller
    AdminCtrl --> VideoUpload["☁️ Cloudinary<br/>Upload Solution<br/>Video"]:::external
    VideoUpload --> VideoURL["🔗 Get Video URL<br/>CDN Link"]:::external
    VideoURL --> SaveProb["💾 MongoDB<br/>problems collection<br/>Insert New Problem<br/>with video URL"]:::database
    SaveProb --> AdminResp["✅ Send Response<br/>Problem Created"]:::controller
    AdminResp --> ReduxAdmin["📊 Redux Update<br/>Refresh Problems"]:::frontend
    ReduxAdmin --> UIAdmin["🎨 Admin List<br/>Refreshed"]:::frontend
    
    %% 6. DASHBOARD FLOW
    Action -->|View Dashboard| DashUI["📊 Dashboard Page<br/>Stats & Progress"]:::frontend
    DashUI --> DashAPI["🔄 Axios GET<br/>/dashboard/stats"]:::frontend
    DashAPI --> DashRoute["🛣️ Express Router<br/>userDashboard.js"]:::routing
    DashRoute --> DashMiddle["🔐 Middleware<br/>JWT Verify"]:::middleware
    DashMiddle --> DashCtrl["⚙️ Controller<br/>userDashboardController<br/>• Aggregate Stats"]:::controller
    DashCtrl --> Aggregate["💾 MongoDB Agg.<br/>Pipeline<br/>Count Solved<br/>Total Attempts<br/>Acceptance Rate"]:::database
    Aggregate --> DashResp["✅ Send Response<br/>Stats JSON"]:::controller
    DashResp --> ReduxDash["📊 Redux Update<br/>Dashboard Data"]:::frontend
    ReduxDash --> UIChart["🎨 Charts & Stats<br/>Rendered"]:::frontend
    
    %% Final Rendering
    UIAuth --> FINAL["🎯 FINAL UI<br/>User Sees Results"]:::user
    UIProbList --> FINAL
    UIResult --> FINAL
    UIChat --> FINAL
    UIAdmin --> FINAL
    UIChart --> FINAL
    Deny --> FINAL
    
    %% LEGEND
    FINAL -.->|ALL DATA FLOWS| Legend["<br/><b>🔐 Security Pipeline:</b> JWT Token → Redis Blacklist Check → Role Validation → Input Validation<br/><b>📊 State Management:</b> Redux Toolkit (authSlice, problemsSlice, userSlice)<br/><b>💾 Persistence:</b> MongoDB (users, problems, submissions, chatHistory)<br/><b>⚡ Cache:</b> Redis (Token Blacklist, Problem Cache)<br/><b>🌐 External:</b> Judge0 (Code Exec), Groq (AI Tutor), Gemini (Career), Cloudinary (Videos)<br/>"]:::endpoint
```

---

## 📋 Complete API Endpoints Reference

| Category | Endpoint | Method | Purpose |
|----------|----------|--------|---------|
| **Auth** | /user/login | POST | User login with credentials |
| | /user/register | POST | New user signup |
| | /user/logout | POST | Logout & blacklist JWT |
| | /user/check | GET | Verify session |
| **Problems** | /problem/getAllProblems | GET | List all problems |
| | /problem/problemById/:id | GET | Get single problem |
| | /problem/solvedByUser | GET | Get solved problems |
| | /problem/create | POST | [Admin] Create problem |
| | /problem/update/:id | PUT | [Admin] Update problem |
| | /problem/delete/:id | DELETE | [Admin] Delete problem |
| **Submit** | /submission/submit/:id | POST | Submit & run hidden tests |
| | /submission/run/:id | POST | Run visible tests only |
| | /submission/history | GET | Get all submissions |
| **AI** | /ai/solveDoubt | POST | AI doubt solver |
| | /ai/chat | POST | General DSA tutor |
| **Career** | /career/guidance | POST | Career advice via Gemini |
| **Dashboard** | /dashboard/stats | GET | User stats & progress |
| **Interview** | /interview/start | POST | AI interview mode |
| **Video** | /video/create | POST | [Admin] Upload solution video |

---

## 🔐 Security Architecture

- **JWT Tokens** stored in HttpOnly cookies with SameSite=Strict
- **Token Blacklist** maintained in Redis for logout handling
- **Role-Based Access** enforced at middleware level (user vs admin)
- **Input Validation** via Zod schemas before processing
- **Password Hashing** using Bcrypt
- **Database Indexing** on frequently queried fields

## 💾 Data Persistence Strategy

- **MongoDB**: Persistent data (users, problems, submissions, chat history)
- **Redis**: Temporary cache (token blacklist, problem list cache with 1-hour TTL)
- **Cloudinary**: Media files (solution videos)

## ⚡ Performance Optimizations

- Redis caching for frequently accessed problem lists
- MongoDB aggregation pipeline for dashboard stats
- Judge0 distributed code execution
- Cloudinary CDN for video delivery
- Frontend Redux caching for state management
