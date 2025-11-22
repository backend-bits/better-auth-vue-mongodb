# Better Auth Vue MongoDB Demo

A modern authentication template built with Nuxt (Vue), Better Auth, and MongoDB. Features user registration, authentication, and a full-featured todo application demonstrating CRUD operations with MongoDB.

## Features

- 🔐 **Authentication**: Complete auth system with Better Auth
  - Email/password registration and login
  - GitHub OAuth support (configurable)
  - Session management with middleware protection
- 🍃 **MongoDB Integration**: Full MongoDB adapter for Better Auth
  - User and session storage
  - Todo CRUD operations
- 🎨 **Modern UI**: Built with Nuxt and Vue components
  - Responsive design
  - Server-side rendering
- ✅ **Todo Management**: Complete todo application
  - Create, read, update, delete todos
  - Toggle completion status
  - User-specific todos with authentication

## Tech Stack

- **Framework**: Nuxt 4 (Vue 3)
- **Authentication**: Better Auth with MongoDB adapter
- **Database**: MongoDB
- **TypeScript**: Full type safety

## Getting Started

This guide will help you set up the project from scratch. Follow these steps carefully to get the application running locally.

### Prerequisites

- **Node.js 18 or higher** - Download from [nodejs.org](https://nodejs.org/)
- **MongoDB database** - Choose one of the options below:
  - Local MongoDB installation
  - MongoDB Atlas (cloud-hosted)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd better-auth-vue-mongodb
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up MongoDB

#### Option A: Local MongoDB (Recommended for Development)

1. **Install MongoDB Community Edition**:
   - **Windows**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - **macOS**: Use Homebrew: `brew install mongodb-community`
   - **Linux**: Follow the [official installation guide](https://docs.mongodb.com/manual/installation/)

2. **Start MongoDB**:
   ```bash
   # Windows (as Administrator)
   net start MongoDB

   # macOS with Homebrew
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

3. **Verify MongoDB is running**:
   ```bash
   mongo --version
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (free tier is sufficient)
3. Get your connection string from the "Connect" button
4. Whitelist your IP address (0.0.0.0/0 for development)

### Step 4: Configure Environment Variables

1. **Create `.env`** file in the root directory:

   ```bash
   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017  # For local MongoDB
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net  # For Atlas
   MONGODB_DB=better-auth

   # Better Auth Configuration
   NUXT_PUBLIC_AUTH_URL=http://localhost:3000
   BETTER_AUTH_SECRET=your-secure-secret-key-here-minimum-32-characters

   # GitHub OAuth (required for social login)
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret
   ```

#### Generating BETTER_AUTH_SECRET

You need a secure random string of at least 32 characters. Generate it using one of these methods:

**Option 1: Using OpenSSL (Recommended)**
```bash
openssl rand -base64 32
```

**Option 2: Using Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

#### Setting Up GitHub OAuth

1. Go to [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the form:
   - **Application name**: Better Auth Vue Demo (or any name)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. Copy the **Client ID** and **Client Secret** to your `.env` file

### Step 5: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 6: Verify Setup

1. Visit the homepage - you should see the welcome page
2. Click "Sign Up" and create an account
3. Try logging in with email/password or GitHub
4. Access the todos page to test CRUD operations

### Troubleshooting

- **MongoDB connection issues**: Ensure MongoDB is running and the URI is correct
- **Auth errors**: Double-check your `BETTER_AUTH_SECRET` and GitHub OAuth credentials
- **Port conflicts**: If port 3000 is busy, Nuxt will suggest an alternative port
- **Environment variables not loading**: Ensure the file is named `.env`

## Project Structure

```
├── lib/                   # Core utilities and configuration
│   ├── auth.ts           # Better Auth configuration
│   ├── auth-client.ts    # Client-side auth hooks
│   ├── auth-server.ts    # Server-side auth utilities
│   ├── actions.ts        # Server actions with auth checks
│   ├── mongodb.ts        # MongoDB client setup
│   ├── env.ts            # Environment variable validation
│   ├── types.ts          # TypeScript definitions
│   └── utils.ts          # Utility functions
├── server/api/           # Nuxt server API routes
│   └── auth/[...all]/    # Better Auth API routes
├── pages/                # Nuxt pages (auto-generated)
├── components/           # Vue components
├── app.vue               # Root component
└── nuxt.config.ts        # Nuxt configuration
```

## Authentication Flow

1. **Landing Page**: Welcome screen that redirects authenticated users to todos
2. **Registration/Login**: Forms with validation and error handling
3. **Todo Dashboard**: Protected route with user profile and todo management
4. **Session Management**: Automatic session handling with Better Auth

## API Routes

- `POST /api/auth/*` - Better Auth endpoints (handled automatically)

Todo operations are handled via server actions in `lib/actions.ts`.

## MongoDB Schema

The app uses Better Auth's automatic schema creation for users and sessions, plus custom collections for todos with proper user relationships.

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run generate` - Generate static site

## Production Deployment

This template is **development-ready and secure for initial use**, but **production deployment requires additional configuration**. The template provides a solid foundation, but making it production-ready is the responsibility of the developer.

### Security Enhancements

1. **HTTPS Enforcement**:
   ```typescript
   // In nuxt.config.ts
   export default defineNuxtConfig({
     // ... other config
     nitro: {
       headers: {
         'X-Frame-Options': 'DENY',
         'X-Content-Type-Options': 'nosniff',
         'Referrer-Policy': 'strict-origin-when-cross-origin'
       }
     }
   })
   ```

2. **Environment Variables**:
   - Use different secrets for each environment
   - Store secrets in secure vaults (AWS Secrets Manager, etc.)
   - Never commit `.env` files

3. **Rate Limiting**:
   - Implement rate limiting for auth endpoints
   - Consider using services like Cloudflare or AWS WAF

### Infrastructure Setup

1. **Database**:
   - Use managed MongoDB (MongoDB Atlas, AWS DocumentDB)
   - Set up automated backups
   - Configure connection pooling properly
   - Enable SSL connections

2. **Deployment**:
   - Use platforms like Vercel, Netlify, or AWS
   - Set up CI/CD pipelines
   - Implement health checks
   - Configure monitoring

3. **Monitoring & Logging**:
   - Add error tracking (Sentry, LogRocket)
   - Set up application monitoring
   - Implement audit logging for auth events

### Performance Optimization

1. **Caching**:
   - Implement Redis for session storage
   - Cache static assets
   - Use CDN for global distribution

2. **Database Optimization**:
   - Add database indexes
   - Implement query optimization
   - Set up read replicas if needed

### Compliance & Security

1. **Data Protection**:
   - Implement GDPR compliance features
   - Add data encryption at rest
   - Set up proper data retention policies

2. **Regular Maintenance**:
   - Keep dependencies updated
   - Regular security audits
   - Monitor for vulnerabilities

### Additional Recommendations

- **Load Testing**: Test your application under load before production
- **Backup Strategy**: Implement automated backups and disaster recovery
- **Documentation**: Maintain deployment and maintenance docs
- **Team Training**: Ensure your team understands the security measures

**Remember**: Security is an ongoing process. Regularly review and update your security measures as new threats emerge.

## Learn More

- [Better Auth Documentation](https://better-auth.com)
- [Nuxt Documentation](https://nuxt.com/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vue.js Documentation](https://vuejs.org/)
