# 🏎️ ApexDrive / ApexMotors — Full-Stack Luxury Auto Marketplace

A full-stack luxury automotive marketplace built with **React + TypeScript + Vite + Tailwind CSS** (`frontend/`) and **Node.js + Express + MongoDB** (`backend/`), featuring JWT authentication, concierge garage task management, vehicle catalog filtering, cart/wishlist/compare persistence, and checkout order authorization.

---

## 🌐 Live Deployment Links

| Service | Platform | Live URL |
| :--- | :--- | :--- |
| 🖥️ **Frontend Website** | ▲ Vercel | [https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app](https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app) |
| ⚙️ **Backend REST API** | 🚀 Render | [https://apexdrive-luxury-auto-marketplace.onrender.com](https://apexdrive-luxury-auto-marketplace.onrender.com) |
| 💚 **Backend Health Check** | 🚀 Render | [https://apexdrive-luxury-auto-marketplace.onrender.com/api/health](https://apexdrive-luxury-auto-marketplace.onrender.com/api/health) |
| 📦 **Source Repository** | 🐙 GitHub | [https://github.com/sinhmaraman02-boop/ApexDrive-Luxury-Auto-Marketplace](https://github.com/sinhmaraman02-boop/ApexDrive-Luxury-Auto-Marketplace) |

---

## 📁 Project Structure

```text
ApexDrive-Luxury-Auto-Marketplace/
├── frontend/                                # ⚛️ React 19 + TypeScript + Vite + Tailwind CSS
│   ├── vercel.json                          # 🔀 SPA rewrite rules for React Router on Vercel
│   ├── .env.example                         # 🔧 VITE_API_URL template
│   └── src/                                 # 📄 Pages, components, context, and API client
├── backend/                                 # 🟢 Node.js + Express + Mongoose + Zod + JWT
│   ├── .env.example                         # 🔐 Backend environment variable template
│   ├── test/api.test.mjs                    # 🧪 Automated API test suite
│   └── src/                                 # 🛠️ Models, controllers, routes, middleware, seed
└── stitch_apexdrive_luxury_auto_marketplace/ # 🎨 Original Google Stitch HTML & design tokens
```

---

## ⚡ Quick Local Setup

### 1️⃣ Backend (`backend/`)
```bash
cd backend
npm install
cp .env.example .env    # Update MONGODB_URI and JWT_SECRET
npm run dev             # Starts API on http://localhost:5000
npm test                # Runs automated API tests
```

### 2️⃣ Frontend (`frontend/`)
```bash
cd frontend
npm install
cp .env.example .env    # VITE_API_URL=http://localhost:5000/api
npm run dev             # Starts app on http://localhost:5173
```

---

## 🧭 Step-by-Step Guide to Create a Full-Stack Web Application from Scratch

🛠️ **Tools:** ChatGPT, Google Stitch / Replit / Figma Make, Antigravity IDE, React, Node.js, and GitHub

### 💡 Step 1: Plan Your Project Idea
First, decide what you want to build. Clearly define the purpose of your application, its target users, and the features you want to include.
If you are unsure how to structure your idea, explain it to ChatGPT and ask it to prepare a detailed project brief and development prompt.

**Example Project: Student Task Manager**
- 📝 Students can register and log in.
- ✏️ Students can create, update, and delete tasks.
- ⏰ Each task can have a deadline and status.
- 📊 Students can view pending and completed tasks.
- 🗄️ Task data is stored in a database.

**Sample prompt for ChatGPT:**
> I want to build a Student Task Manager web application. Students should be able to register, log in, create and manage tasks, set deadlines, and track task completion. Suggest a modern UI design, required pages, features, and a suitable technology stack. Prepare a detailed development prompt that I can use in Antigravity IDE.

### 🎨 Step 2: Design the Frontend UI
Before developing the complete application, you can use AI-powered design tools to create the user interface from your idea.

**Recommended tools:**
- ✨ Google Stitch
- ⚡ Replit Design
- 🎯 Figma Make

Explain your idea in a prompt and let the tool generate the initial UI design.

**Example UI prompt:**
> Design a modern, responsive Student Task Manager web application. Include a login page, registration page, dashboard, task creation form, task list, task status filters, and a profile page. Use a clean layout, a sidebar for navigation, responsive cards, and a professional color palette. Include sample tasks and realistic dashboard data. Make the interface suitable for college students.

Review the generated design and refine it until you are satisfied with the layout, colors, pages, and overall user experience.
- 📦 **Export the project:** Download or export the generated code if the tool supports it. If a ZIP file is provided, extract it into your project directory.
- ℹ️ **Note:** Export options vary by tool. Some tools provide source code, while others may offer a connected development environment or limited export options.

### 💻 Step 3: Open the Project in Antigravity IDE
Open Antigravity IDE and load the extracted project folder. Inspect the existing files to understand the generated structure (HTML, CSS, JavaScript, images, and other assets).

#### 🅰️ Option A: Convert an Existing UI into React
Use this option if you have already generated your design using Google Stitch or another design tool.

> Act as a professional full-stack web developer. The folder I have opened contains a UI design generated using Google Stitch. Analyze the existing project files and convert the design into a React frontend.
>
> Requirements:
> 1. Create a separate `frontend` directory for the React application.
> 2. Convert every existing page into reusable React components and pages.
> 3. Preserve the original design, layout, colors, typography, and responsiveness as closely as possible.
> 4. Reuse the existing CSS, images, icons, and other assets wherever appropriate.
> 5. Set up routing between pages.
> 6. Organize the code into a clean, maintainable folder structure.
> 7. Use the appropriate package manager and provide the required installation and run commands.
> 8. Do not start backend development yet.
> 9. Run the frontend, fix compilation errors, and verify that all pages load correctly.
>
> First inspect the existing files, then implement the changes. Do not delete original assets unless they are no longer needed.

#### 🅱️ Option B: Build the React Frontend from Scratch
Use this option if you do not have an existing UI design. Ask ChatGPT to create a detailed frontend development prompt based on your project idea, then paste it into Antigravity Agent specifying:
- 🎯 Project objective and target users
- 📄 Required pages and features
- 🎨 UI layout, color palette, and responsive behavior
- ⚛️ React and routing requirements
- 🗂️ Component and folder structure
- ✅ Validation, error handling, and loading states
- 🚀 Installation and execution instructions

### 🔍 Step 4: Develop and Verify the Frontend
Once the React frontend has been created, ask Antigravity to start the development server.

> Run the frontend application, check for compilation and runtime errors, and fix any issues you find. Verify that the routes, navigation, forms, and responsive layouts work correctly. Start the frontend development server and provide the local URL so I can test it manually.

Open the returned URL in your browser and check:
- ✅ All pages open correctly
- ✅ Navigation works
- ✅ Buttons and forms respond as expected
- ✅ Layout works on desktop and mobile screens
- ✅ No major console errors occur

⚠️ *Important: At this stage, the UI may use sample data. Features such as login, registration, and saving tasks will not be fully functional until the backend is implemented and integrated.*

### 🛠️ Step 5: Develop the Backend
After the frontend is ready, develop the backend using Node.js, Express.js, and MongoDB inside a separate `backend` directory and connect it to the React frontend.

> Node.js is already installed on my system. Develop the backend for the React frontend that is already present in the `frontend` directory.
>
> Requirements:
> 1. Create a separate `backend` directory using Node.js and Express.js.
> 2. Analyze the existing frontend and identify all required backend features and API endpoints.
> 3. Implement REST APIs for user authentication and task creation, retrieval, updating, and deletion.
> 4. Use MongoDB for persistent data storage.
> 5. Implement secure password hashing and appropriate authentication and authorization.
> 6. Validate incoming requests and handle errors properly.
> 7. Configure environment variables using a `.env` file and provide a `.env.example` file without real secrets.
> 8. Configure CORS appropriately so the React frontend can communicate with the backend.
> 9. Connect the frontend to the backend APIs and replace sample data wherever appropriate.
> 10. Add the required dependencies, scripts, and setup instructions.
> 11. Test the API endpoints and fix errors.
>
> Inspect the existing project before making changes. Keep the frontend and backend organized separately, and explain any database configuration or credentials I need to provide. Do not hardcode passwords, API keys, or other secrets.

### 🧪 Step 6: Run and Test the Complete Application
Start both the frontend and backend servers and test the full end-to-end flow:

> Run both the frontend and backend applications. Check that both servers start successfully, verify the frontend-to-backend API connection, and fix any runtime errors. Confirm that the database connection works if configured. Provide the frontend URL, backend URL, and any required testing instructions. I will test the application manually.

Verify in the browser:
- 🔐 Register a new user and log in
- ➕ Create a task with a deadline
- 📋 View the task in the dashboard
- ✏️ Update task details and status
- 🗑️ Delete a task
- 🔄 Refresh the page and confirm saved data persists
- 🛡️ Verify users cannot access another user's private tasks
- ⚠️ Check error messages for invalid inputs and failed requests

### 🐙 Step 7: Push the Project to GitHub
Before pushing, create a `.gitignore` file excluding:
- `node_modules/`
- `.env`
- Build output (`dist/`, `build/`) and temporary files
- Local logs (`*.log`) and generated files

🔒 *Never commit database passwords, API keys, access tokens, or other secrets.*

```bash
git init
git add .
git commit -m "Initial commit: full-stack application"
git branch -M main
git remote add origin https://github.com/sinhmaraman02-boop/ApexDrive-Luxury-Auto-Marketplace.git
git push -u origin main
```

### ✅ Step 8: Final Project Checklist
- [x] 🎨 Frontend UI is complete and responsive
- [x] 🧭 React pages and navigation work correctly
- [x] ⚙️ Backend APIs are implemented and tested
- [x] 🗄️ Database connection and data persistence work
- [x] 🔗 Frontend and backend communicate successfully
- [x] 🔐 Authentication and authorization work as intended
- [x] 🛡️ Errors and invalid inputs are handled properly
- [x] 🔒 Environment variables and secrets are protected
- [x] 📜 The project runs using the documented commands
- [x] 🐙 Code has been pushed successfully to GitHub
- [x] 📖 A README file contains setup instructions and project details

**Workflow Summary:**
`💡 Project Idea` → `🎨 UI Design` → `⚛️ React Frontend` → `🔍 Frontend Testing` → `⚙️ Backend Development` → `🗄️ Database Integration` → `🧪 Full Application Testing` → `🐙 GitHub Push` → `🚀 Cloud Deployment`

---

## ☁️ Beginner Deployment Guide: React on Vercel + Node.js on Render

### 1️⃣ Understand the Parts
- 🐙 **GitHub:** Stores your project files.
- ▲ **Vercel:** Publishes the React frontend ([`https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app`](https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app)).
- 🚀 **Render:** Runs the Node.js backend ([`https://apexdrive-luxury-auto-marketplace.onrender.com`](https://apexdrive-luxury-auto-marketplace.onrender.com)).
- 🔧 **Environment Variables:** Tell the frontend where the backend API lives and give the backend its database & auth configuration.

```text
👤 Visitor ──▶ ▲ React Website (Vercel) ──▶ 🚀 Node.js API (Render) ──▶ 🍃 MongoDB Atlas
```

### 2️⃣ Before You Start
- ✅ Sign in to the GitHub account containing your repository.
- ✅ Confirm both `frontend/` and `backend/` folders exist on GitHub.
- ✅ Never upload `.env`, passwords, private keys, or secret tokens to GitHub.

### 3️⃣ Deploy the Backend on Render
Deploy the backend first so you have the public Backend URL ready for Vercel.

1. 🌐 Sign in to [https://render.com](https://render.com) with GitHub.
2. ➕ Click **New → Web Service** and connect `ApexDrive-Luxury-Auto-Marketplace`.
3. ⚙️ Enter these exact settings:

| Render Setting | Value for This Project |
| :--- | :--- |
| **Name** | `apexdrive-luxury-auto-marketplace` |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/health` |

4. 🔐 Add **Backend Environment Variables** under **Environment**:

| Variable Key | Value / Purpose |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Your MongoDB Atlas connection string (`mongodb+srv://...`) |
| `JWT_SECRET` | A strong random secret string (use Render's **Generate** button) |
| `JWT_EXPIRES_IN` | `7d` |
| `CORS_ORIGIN` | `https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app` |

5. 🚀 Click **Create Web Service** and verify [`https://apexdrive-luxury-auto-marketplace.onrender.com/api/health`](https://apexdrive-luxury-auto-marketplace.onrender.com/api/health) returns `"database": "connected"`.

### 4️⃣ Deploy the React Frontend on Vercel
1. 🌐 Sign in to [https://vercel.com](https://vercel.com) with GitHub.
2. ➕ Click **Add New → Project** and import `ApexDrive-Luxury-Auto-Marketplace`.
3. ⚙️ Configure the project settings:

| Vercel Setting | Value for This Project |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `frontend` *(⚠️ required — do not leave blank!)* |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

4. 🔧 Add the **Frontend Environment Variable** (select **Production**):

| Variable Key | Value |
| :--- | :--- |
| `VITE_API_URL` | `https://apexdrive-luxury-auto-marketplace.onrender.com/api` |

> 🔒 *Never put database URIs, `JWT_SECRET`, or backend secrets in Vercel frontend environment variables.*

5. 🚀 Click **Deploy** — [`frontend/vercel.json`](frontend/vercel.json) handles SPA rewrites (`/(.*) → /index.html`) so inner routes like `/catalog`, `/garage`, and `/checkout` never return `404 NOT_FOUND`.

### 5️⃣ Connect Vercel to Render
1. ✅ In **Vercel → Settings → Environment Variables**, confirm `VITE_API_URL` is `https://apexdrive-luxury-auto-marketplace.onrender.com/api`.
2. ✅ In **Render → Environment**, confirm `CORS_ORIGIN` is `https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app` (no trailing slash).
3. 🔄 Redeploy both services after changing any environment variable (Vite embeds `VITE_API_URL` at build time).
4. 🧪 Open [`https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app`](https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app) and test catalog loading, user registration/login, task creation, and persistence.

### 6️⃣ How to Publish Later Updates
1. 💾 Commit and push approved changes to `main` on GitHub.
2. 👀 Watch automatic builds in **Render** (`backend/`) and **Vercel** (`frontend/`).
3. 🌐 Test the live website once both deployments complete.

### 7️⃣ Common Problems & Quick Fixes

| Problem | Possible Reason | Solution |
| :--- | :--- | :--- |
| ❌ **Vercel `404 NOT_FOUND`** | Root Directory not set to `frontend`, or missing SPA rewrite | Set **Root Directory = `frontend`** in Vercel Settings and ensure `frontend/vercel.json` is deployed |
| ❌ **Render deployment failed** | Invalid `MONGODB_URI` or missing env var | Check Render **Logs** and confirm MongoDB Atlas Network Access allows `0.0.0.0/0` |
| 🔌 **Website opens, data doesn't load** | Wrong `VITE_API_URL` | Ensure `VITE_API_URL` ends with `/api` and redeploy Vercel |
| 🚫 **CORS error in browser console** | Backend `CORS_ORIGIN` mismatch | Set `CORS_ORIGIN` in Render to exact Vercel URL without trailing `/` |
| 🔄 **Refreshing inner page shows 404** | Missing SPA rewrite rules | Included via `frontend/vercel.json` |
| ⏳ **Backend slow on first request** | Render free tier cold start | Wait ~30–50 seconds for the Render instance to wake up |
| 🔧 **Env var change has no effect** | Old build still cached | Trigger a fresh redeploy on Vercel / Render |

### 8️⃣ Final Deployment Checklist
#### 🚀 Render Backend
- [x] GitHub repository connected (`sinhmaraman02-boop/ApexDrive-Luxury-Auto-Marketplace`)
- [x] Root Directory set to `backend`
- [x] `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN` configured
- [x] Health check live at [`https://apexdrive-luxury-auto-marketplace.onrender.com/api/health`](https://apexdrive-luxury-auto-marketplace.onrender.com/api/health)

#### ▲ Vercel Frontend
- [ ] Root Directory set to `frontend` in Vercel Project Settings
- [x] `VITE_API_URL` set to `https://apexdrive-luxury-auto-marketplace.onrender.com/api`
- [x] `frontend/vercel.json` added for React Router SPA routes
- [ ] Live site verified at [`https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app`](https://apexdrive-luxury-auto-marketplace-f-sigma.vercel.app)

### 📚 Official Help Pages
- 🚀 [Render — Deploy a Node.js Application](https://render.com/docs/deploy-node-express-app)
- 🚀 [Render — Environment Variables](https://render.com/docs/configure-environment-variables)
- ▲ [Vercel — Deployments](https://vercel.com/docs/deployments/overview)
- ▲ [Vercel — Environment Variables](https://vercel.com/docs/projects/environment-variables)
