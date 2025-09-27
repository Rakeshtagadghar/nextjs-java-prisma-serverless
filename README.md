# Product Management App

A full-stack product management application built with Next.js, TypeScript, and Prisma. Features a modern React frontend with serverless API routes and PostgreSQL database integration.

## ✨ Features

- **Product CRUD Operations**: Create, read, update, and delete products
- **Search Functionality**: Search products by name
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean and intuitive user interface with Tailwind CSS
- **Serverless Architecture**: Built for deployment on Vercel's platform
- **Database Integration**: PostgreSQL with Prisma ORM

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless)
- **Database**: PostgreSQL with Prisma ORM
- **Deployment**: Vercel Platform
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ and npm
- Git
- Vercel account (for deployment)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd demo
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Database

#### For Local Development:
1. Install PostgreSQL locally or use Docker
2. Create a new database for the project
3. Copy `.env.example` to `.env` and update the `DATABASE_URL`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name"
```

#### For Production (Vercel):
1. Connect your project to Vercel
2. Add Vercel Postgres database
3. Copy the provided `DATABASE_URL` to your environment variables

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push database schema (creates tables)
npx prisma db push

# Optional: Open Prisma Studio to view/edit data
npx prisma studio
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── api/products/       # API routes for products
│   │   ├── route.ts       # GET, POST /api/products
│   │   └── [id]/route.ts  # GET, PUT, DELETE /api/products/[id]
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ProductCard.tsx    # Product display component
│   ├── ProductForm.tsx    # Product creation/editing form
│   ├── ProductList.tsx    # Product listing component
│   └── SearchBar.tsx      # Search functionality
├── lib/
│   ├── api.ts            # API client functions
│   └── db.ts             # Database connection
├── types/
│   └── product.ts        # TypeScript type definitions
└── prisma/
    └── schema.prisma     # Database schema
```

## 🔌 API Endpoints

### Products API

- **GET** `/api/products` - Get all products (supports `?q=search_term` for search)
- **POST** `/api/products` - Create a new product
- **GET** `/api/products/[id]` - Get a specific product
- **PUT** `/api/products/[id]` - Update a product
- **DELETE** `/api/products/[id]` - Delete a product

### Request/Response Format

```typescript
// Product interface
interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
}

// Create product request
{
  "name": "Product Name",
  "description": "Product Description",
  "price": 29.99
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Connect to Vercel**:
   ```bash
   vercel login
   vercel
   ```

2. **Set Environment Variables**:
   - Go to your Vercel dashboard
   - Navigate to your project → Settings → Environment Variables
   - Add `DATABASE_URL` with your Vercel Postgres connection string

3. **Deploy**:
   ```bash
   vercel --prod
   ```

4. **Alternative: GitHub Integration**:
   - Push your code to GitHub
   - Connect your GitHub repo to Vercel
   - Vercel will auto-deploy on pushes to main branch

### Environment Variables

```env
DATABASE_URL="your_postgresql_connection_string_here"
```

## 🧪 Development

- **Development Server**: `npm run dev`
- **Build**: `npm run build`
- **Start Production**: `npm start`
- **Lint**: `npm run lint`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database ORM powered by [Prisma](https://www.prisma.io/)
- Deployed on [Vercel](https://vercel.com/)
