# Integrated AI Full Stack Application

This project combines the distinct practicals from the supplied voiceover scripts:

- First AI API call using the Google GenAI SDK
- AI response handling and error scenarios
- Express backend service
- Reusable AI service layer
- Content summarization
- Email generation
- Code explanation
- React chatbot interface
- CORS support for the React frontend

## Project structure

```text
ai-fullstack-integrated/
├── backend/
│   ├── services/
│   │   └── aiService.js
│   ├── .env.example
│   ├── package.json
│   └── index.js
├── frontend/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── Chatbot.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## 1. Configure the backend

Open a terminal in the `backend` folder and run:

```bash
npm install
```

Create a file named `.env` in the `backend` folder. Copy the contents of `.env.example` into it and replace the placeholder with your Google Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Do not share or upload your real API key.

Start the backend:

```bash
npm start
```

The backend runs at:

```text
http://localhost:300
```

## 2. Start the React frontend

Open a second terminal in the `frontend` folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

## 3. Available backend endpoints

| Method | Endpoint | Request body |
|---|---|---|
| GET | `/` | None |
| POST | `/generate` | `{"prompt":"Explain Node.js."}` |
| POST | `/summarize` | `{"content":"Text to summarize."}` |
| POST | `/email` | `{"topic":"A professional welcome email."}` |
| POST | `/code-explain` | `{"code":"console.log('Hello');"}` |

All AI features use the reusable functions in `backend/services/aiService.js`.

## Notes

- The backend uses port `300`, matching the supplied voiceover scripts.
- The frontend uses Vite's development server, normally on port `5173`.
- The API key is read from `backend/.env`; it is not placed in the React frontend.
- The model name `gemini-3.5-flash` is retained from the supplied scripts. If Google reports that this model is unavailable for your API key or account, update the `MODEL` constant in `backend/services/aiService.js` to a model currently available in your Google AI account.
