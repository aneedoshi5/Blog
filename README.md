# Next.js Blog Platform

A modern, full-stack blog platform built entirely with **Next.js, JavaScript, and MongoDB Atlas**.

![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black) ![React](https://img.shields.io/badge/React-18.2.0-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)

---

## 🌟 Features

- ✍️ **Create Posts** - Write blog posts with rich content
- 📖 **View Posts** - Browse all posts with elegant cards
- ✏️ **Edit Posts** - Update existing posts
- 🗑️ **Delete Posts** - Remove posts with confirmation
- 🔍 **Search** - Find posts by title or content
- 🏷️ **Filter** - Filter posts by category
- 📱 **Responsive** - Works on all devices
- 🎨 **Modern UI** - Clean design with Tailwind CSS
- ⚡ **Fast** - Built with Next.js for optimal performance
- 🌐 **API Routes** - Built-in backend with Next.js API routes

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ installed
- MongoDB Atlas account (free)

### Installation

1. **Clone or download this project**
   ```bash
   cd nextjs-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB Atlas**
   - Create free cluster at https://cloud.mongodb.com
   - Create database user
   - Whitelist IP: 0.0.0.0/0
   - Get connection string

4. **Configure environment**
   
   Create/edit `.env.local`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/blog_database?retryWrites=true&w=majority
   DB_NAME=blog_database
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   - Visit: http://localhost:3000

---

## 📖 Full Setup Guide

For detailed step-by-step instructions including VS Code setup, see **[VSCODE_SETUP.md](VSCODE_SETUP.md)**

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with server-side rendering
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Beautiful icons
- **Sonner** - Toast notifications

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **MongoDB** - NoSQL database (Atlas cloud)
- **JavaScript** - No Python required!

---

## 📁 Project Structure

```
nextjs-blog/
├── pages/
│   ├── index.js              # Homepage
│   ├── create.js             # Create post
│   ├── post/[id].js          # Post detail
│   ├── edit/[id].js          # Edit post
│   ├── api/
│   │   ├── posts/
│   │   │   ├── index.js      # GET/POST posts
│   │   │   └── [id].js       # GET/PUT/DELETE post
│   │   └── categories.js     # GET categories
│   ├── _app.js               # App wrapper
│   └── _document.js          # Document
├── lib/
│   └── mongodb.js            # DB connection
├── styles/
│   └── globals.css           # Global styles
├── .env.local                # Environment variables
├── package.json              # Dependencies
└── next.config.js            # Next.js config
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts (with search/filter) |
| POST | `/api/posts` | Create new post |
| GET | `/api/posts/[id]` | Get single post |
| PUT | `/api/posts/[id]` | Update post |
| DELETE | `/api/posts/[id]` | Delete post |
| GET | `/api/categories` | Get all categories |

### Example API Usage

**Create a post:**
```javascript
fetch('/api/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Post',
    content: 'Post content...',
    author: 'John Doe',
    category: 'Technology',
    tags: ['coding', 'javascript']
  })
});
```

**Search posts:**
```javascript
fetch('/api/posts?search=javascript');
```

**Filter by category:**
```javascript
fetch('/api/posts?category=Technology');
```

---

## 🚀 Deployment

### Deploy to Vercel (1-Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Click the button above
2. Connect your GitHub repository
3. Add environment variable: `MONGODB_URI`
4. Deploy!

### Manual Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add environment variables on Vercel dashboard
# Settings → Environment Variables → Add MONGODB_URI
```

### Other Platforms

- **Netlify**: Use Netlify CLI
- **Railway**: Connect GitHub repo
- **Digital Ocean**: App Platform

---

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Check code quality
```

---

## 🎨 Customization

### Change Colors

Edit `styles/globals.css`:
```css
.btn-primary {
  background: linear-gradient(135deg, #your-color 0%, #your-color 100%);
}
```

### Add More Categories

Edit the `categories` array in:
- `pages/create.js`
- `pages/edit/[id].js`

### Change Fonts

Edit `pages/_document.js` to add different Google Fonts.

---

## 🐛 Troubleshooting

### MongoDB Connection Error

- Verify `.env.local` has correct connection string
- Check MongoDB Atlas: Network Access allows 0.0.0.0/0
- Ensure database user exists and password is correct

### Port Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)

---

## 🤝 Contributing

Contributions welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

Built with ❤️ by [Your Name]

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- MongoDB for cloud database
- Tailwind CSS for styling
- Lucide for icons

---

**⭐ If you find this helpful, please star the repository!**

---

## 🎯 What's Next?

Potential features to add:
- User authentication
- Comments on posts
- Like/favorite posts
- Rich text editor
- Image uploads
- Pagination
- Share to social media
- RSS feed
- Dark mode

Feel free to implement and contribute!
# The-Blog
# The-Blog
# Blog
