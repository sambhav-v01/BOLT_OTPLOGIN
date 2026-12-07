# OTP Login Frontend (React + Vite, plain CSS)

## Run
```
npm install
cp .env.example .env     # set VITE_API_URL to your backend
npm run dev              # http://localhost:5173
```

## Build / deploy
`npm run build` outputs `dist/`. On Vercel/Netlify set the env var `VITE_API_URL` to the deployed backend URL
(`vercel.json` already handles SPA routing). Add the deployed frontend URL to the backend's `CORS_ORIGINS`.

## Flow
- `/register` collects email, first name, last name and shows the generated 6-digit code.
- `/` is the checkout form. Once a complete email is typed, a debounced background check runs. If the email is registered, a modal asks for the code (or the user can skip). After login the user's name is shown above the form.
