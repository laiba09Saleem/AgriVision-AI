# AgriVision - AI Plant Disease Detection

![AgriVision Banner](https://img.shields.io/badge/React-18.3.1-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue) ![Vite](https://img.shields.io/badge/Vite-5.4.19-yellow) ![Supabase](https://img.shields.io/badge/Supabase-2.101.1-green) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-blue)

AgriVision is an AI-powered web application that helps farmers and plant enthusiasts detect plant diseases instantly. Using advanced computer vision and machine learning, the app analyzes uploaded plant leaf images to identify diseases, provide treatment recommendations, and offer prevention tips.

## 🌟 Features

- **Instant Disease Detection**: Upload a photo of your plant leaf and get instant analysis
- **AI-Powered Analysis**: Uses Google Gemini 2.5 Flash model for accurate disease identification
- **Comprehensive Reports**: Get detailed disease diagnosis, severity assessment, and confidence scores
- **Treatment Recommendations**: Receive actionable cure steps and prevention strategies
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS for a smooth user experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Processing**: Get results in seconds with our optimized AI pipeline

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Beautiful and accessible UI components
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **React Query** - Data fetching and state management

### Backend & AI
- **Supabase** - Backend-as-a-Service for functions and database
- **Google Gemini 2.5 Flash** - Advanced AI model for image analysis
- **Deno** - Runtime for Supabase Edge Functions

### Development & Testing
- **Vitest** - Fast unit testing framework
- **Playwright** - End-to-end testing
- **ESLint** - Code linting and formatting
- **TypeScript** - Type checking

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or bun package manager
- Supabase account and project

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AgriVision
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Supabase Setup**
   - Create a new Supabase project
   - Deploy the edge function:
     ```bash
     supabase functions deploy detect-disease
     ```
   - Set the `LOVABLE_API_KEY` environment variable in your Supabase project settings

5. **Start the development server**
   ```bash
   npm run dev
   # or
   bun run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173` to see the application running.

## 📖 Usage

1. **Upload Image**: Click the upload area or drag and drop a plant leaf image
2. **AI Analysis**: The app will process your image using advanced computer vision
3. **View Results**: Get detailed analysis including:
   - Disease identification
   - Severity level
   - Confidence score
   - Treatment steps
   - Prevention tips

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npx playwright test
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel/Netlify
1. Connect your repository to Vercel or Netlify
2. Set environment variables in your deployment platform
3. Deploy!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev) - AI-powered development platform
- AI model powered by Google Gemini
- UI components from [Shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ for farmers and plant lovers worldwide**
