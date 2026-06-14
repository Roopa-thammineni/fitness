# FitTrack AI 🏋️‍♂️✨

FitTrack AI is a modern, high-fidelity fitness tracking web application that allows users to log workouts, track calories, and receive personalized exercise recommendations from an **AI Fitness Coach** powered by LangChain and Google Gemini.

### 🌐 Live Deployment
* **Frontend (Vercel)**: [https://fitness-9lnjlcppi-t-roopa-sais-projects.vercel.app/](https://fitness-9lnjlcppi-t-roopa-sais-projects.vercel.app/)
* **Backend (Render)**: [https://fitnesstrack-backend.onrender.com/](https://fitnesstrack-backend.onrender.com/) *(or your custom Render backend)*

---

## 🌟 Key Features

* **Dashboard Analytics**: Tracks total daily calories burned, number of workouts, and average calories burned per workout. Shows weekly breakdown charts and category distributions.
* **Structured Workout Logger**: Quick-log workouts using a structured shorthand format:
  ```text
  #Legs
  -Back Squat
  -4 setsX12 reps
  -40 kg
  -15 min
  ```
* **🤖 AI Fitness Coach (New)**: Integrates **LangChain** and Google's **Gemini 2.5-Flash** model to:
  * Analyze your last 10 workout records.
  * Provide personalized progress reviews based on your goals (Muscle Building, Weight Loss, Strength, etc.).
  * Suggest targeted exercises suited to your fitness level and available equipment.
* **One-Click Log Sync**: Directly import suggestions from the AI Coach into your active workout log with a single click.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, Redux Toolkit, Redux Persist, Styled Components, Material-UI, DayJS, Vercel
* **Backend**: Node.js, Express, Mongoose, JWT, Nodemon, Render
* **AI Engine**: LangChain, `@langchain/google-genai` (Gemini API)
* **Database**: MongoDB

---

## ⚙️ Local Setup and Configuration

The repository is structured as a monorepo with `client` and `server` folders.

### 1. Environment Configuration
Create a `.env` file in the `server` directory. You can use the template from `server/.env.example`:
```env
MONGODB_URL=<your-mongodb-connection-string>
JWT=super_secret_jwt_key_12345
GEMINI_API_KEY=<your-google-gemini-api-key>
```
* **Gemini API Key**: Obtain a free key from [Google AI Studio](https://aistudio.google.com/).
* **MongoDB URL**: Use local `mongodb://localhost:27017/fittrack` or a free MongoDB Atlas connection string.

---

### 2. Run Locally

#### Start the Server (Backend)
```bash
cd server
npm install
npm run start
```
*Starts backend server on port `8080`.*

#### Start the Client (Frontend)
```bash
cd client
npm install
npm start
```
*Launches frontend application at `http://localhost:3000`.*
