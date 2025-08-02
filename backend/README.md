# LearnSat Backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your secrets.
3. Start MongoDB locally or use MongoDB Atlas.
4. Run the server:
   ```bash
   node server.js
   ```

## Structure
- `models/` : Mongoose schemas (User, Course, Blog, etc)
- `routes/` : Express API endpoints
- `utils/`  : Helpers (auth, file upload, etc)
- `uploads/`: Uploaded files (videos, PDFs, images)

## Main Features
- JWT Authentication
- Social login integration (Google, Facebook)
- Course CRUD & enrollment
- Blog & comments
- Payment tracking
- Certificates
- Notifications
- File upload
- Ready for mobile API

---

## Security & Production
- Use HTTPS
- Set strong JWT secret
- Sanitize all inputs
- Limit file types/sizes for uploads
