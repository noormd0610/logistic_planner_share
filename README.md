# Logistic Planner

## Setup

1. Install dependencies
   - At project root:
     ```bash
     npm install
     ```
   - In backend folder:
     ```bash
     cd backEnd
     npm install
     ```
   - In frontend folder:
     ```bash
     cd frontEnd
     npm install
     ```

2. Environment variables
   - Copy `backEnd/.env.example` to `backEnd/.env`
   - Fill in the values for:
     - `PORT`
     - `MONGO_URI`
     - `JWT_SECRET`
     - `CLOUDINARY_CLOUD_NAME`
     - `CLOUDINARY_API_KEY`
     - `CLOUDINARY_API_SECRET`

3. Run the project
   - Start backend:
     ```bash
     cd backEnd
     npm start
     ```
   - Start frontend:
     ```bash
     cd frontEnd
     npm run dev
     ```

## Notes

- Do not commit real secrets or `.env` files.
- This directory structure is prepared for sharing; node_modules were removed and an env example was added.
