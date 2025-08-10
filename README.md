# 🤖 FazBot - AI-Powered Personal Chatbot

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.1.11-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Google_Gemini-AI-4285F4?style=for-the-badge&logo=google&logoColor=white" />
</div>

## 📋 Overview

FazBot is an intelligent personal chatbot built with React and powered by Google's Gemini 2.0 Flash AI model. It features a beautiful animated avatar using Lottie animations and provides an interactive chat interface for users to ask questions and receive AI-generated responses with a personal touch.

## ✨ Features

### 🎭 **Animated Avatar Interface**
- Beautiful Lottie-based animated character
- Interactive avatar with smooth animations
- Professional character design with blinking, hair movement, and expressions

### 💬 **Interactive Chat System**
- Real-time text input with send button
- Enter key support for quick message sending
- Loading states with animated spinner
- Scrollable response area with overflow handling

### 🧠 **AI-Powered Responses**
- Integration with Google Gemini 2.0 Flash API
- Personalized responses based on context
- Error handling with humorous fallback messages
- Support for complex conversations

### 🎨 **Modern UI/UX**
- Clean, responsive design using Tailwind CSS
- Orange-themed branding (#ffae28)
- Smooth transitions and hover effects
- Mobile-friendly responsive layout

### 🛡️ **Robust Error Handling**
- Graceful API error management
- Funny error messages for better user experience
- Connection status indicators
- Input validation and sanitization

## 🛠️ Tech Stack

### **Frontend Framework**
- **React 18.3.1** - Modern React with hooks and functional components
- **Vite 5.4.10** - Lightning-fast build tool and dev server

### **Styling & Animation**
- **Tailwind CSS 4.1.11** - Utility-first CSS framework
- **Lottie React 2.4.1** - High-quality animations

### **AI Integration**
- **Google Gemini 2.0 Flash** - Advanced language model
- **RESTful API** - Direct integration with Google's generative AI

### **Development Tools**
- **ESLint 9.13.0** - Code linting and quality assurance
- **Modern ES modules** - Latest JavaScript standards

## 📁 Project Structure

```
FazBot/
├── 📁 public/
│   └── vite.svg                    # Vite favicon
├── 📁 src/
│   ├── 📄 App.jsx                  # Main application component
│   ├── 📄 main.jsx                 # React app entry point
│   ├── 📄 index.css                # Global styles with Tailwind
│   ├── 📁 assets/
│   │   └── avatar.json             # Lottie animation data
│   └── 📁 components/
│       └── Avatar.jsx              # Animated avatar component
├── 📄 index.html                   # HTML template
├── 📄 package.json                 # Dependencies and scripts
├── 📄 vite.config.js              # Vite configuration
├── 📄 eslint.config.js            # ESLint rules
├── 📄 .env                        # Environment variables
├── 📄 .gitignore                  # Git ignore rules
└── 📄 README.md                   # This file
```

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v16 or higher)
- npm or yarn package manager
- Google Cloud API key for Gemini

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd FazBot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_API=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_API_KEY
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### **Production Build**
```bash
npm run build
npm run preview
```

## 🔧 Configuration

### **Environment Variables**
- `VITE_API` - Google Gemini API endpoint with your API key

### **Customization Options**
- **Branding Colors**: Modify the orange theme in Tailwind classes
- **Avatar Animation**: Replace `avatar.json` with your custom Lottie file
- **API Integration**: Update the API endpoint and payload structure
- **Error Messages**: Customize the funny error responses array

## 🎯 Usage

### **Basic Chat**
1. Type your question in the input field
2. Click the send button or press Enter
3. Watch the AI respond with intelligent answers
4. Scroll through the response area for longer conversations

### **Avatar Interaction**
- Click on the animated avatar for a quick demo
- Enjoy the smooth Lottie animations and character expressions

### **Error Handling**
- The bot provides humorous error messages when API calls fail
- Connection issues are handled gracefully with user-friendly feedback

## 🧩 Key Components

### **App.jsx**
Main application logic including:
- State management for chat interface
- API integration with error handling
- User input processing and validation
- Response formatting and display

### **Avatar.jsx**
Animated character component featuring:
- Lottie animation integration
- Click event handling
- Smooth continuous animations

### **Styling System**
Modern CSS approach using:
- Tailwind utility classes
- Custom color theming
- Responsive design patterns
- Smooth transitions and animations

## 🔒 Security Features

- Environment variable protection for API keys
- Input sanitization and validation
- Error message sanitization
- Secure API communication

## 📱 Responsive Design

- Mobile-first approach
- Flexible layouts that adapt to screen sizes
- Touch-friendly interface elements
- Optimized performance on all devices

## 🚨 Error Handling

The application includes comprehensive error handling:

- **API Failures**: Graceful degradation with humorous messages
- **Network Issues**: User-friendly connection error feedback
- **Input Validation**: Prevents empty or invalid submissions
- **Loading States**: Clear visual feedback during processing

## 🎨 Design Principles

- **Minimalist Interface**: Clean, distraction-free design
- **Consistent Branding**: Orange theme throughout the application
- **Smooth Interactions**: Animated transitions for better UX
- **Accessibility**: Proper focus states and keyboard navigation

## 🔄 Future Enhancements

- [ ] Chat history persistence
- [ ] Multiple conversation threads
- [ ] Voice input/output capabilities
- [ ] Custom avatar options
- [ ] Theme customization
- [ ] Export chat functionality
- [ ] Multi-language support

## 👨‍💻 Author

**Mohd Faziel**
- Personal AI Assistant Project
- Built with modern React and AI technologies

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please create an issue in the repository.

---

<div align="center">
  <h3>🌟 Enjoy chatting with FazBot! 🌟</h3>
  <p>A modern AI chatbot experience with personality and style.</p>
</div>
