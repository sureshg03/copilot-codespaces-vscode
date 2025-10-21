# FreelanceHub - Enterprise Client Portal

A comprehensive, enterprise-grade client portal for freelancers built with React, TypeScript, Tailwind CSS, Framer Motion, and ShadCN/UI.

## 🎨 Design Features

- **Color Palette**: Royal Purple (#6A0DAD) with Soft Lavender (#E9E4F9) accents
- **Modern UI/UX**: Flat design with rounded corners and subtle shadows
- **Smooth Animations**: Framer Motion transitions throughout
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Custom Scrollbar**: Purple-themed custom scrollbars

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: ShadCN/UI + Radix UI
- **Icons**: Lucide React
- **Command Palette**: CMDK

## 📦 Installation

```bash
# Navigate to project directory
cd freelance-portal

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🎯 Features

### Three Role-Based Dashboards

#### 1. Client Dashboard
- Project overview cards with progress tracking
- AI-generated daily summaries
- Active team member monitoring
- Recent files and documents
- Task tracking with status badges
- Quick action buttons

#### 2. Freelancer Dashboard
- Kanban task board (To Do → In Progress → Done)
- Interactive timer with start/pause
- Earnings tracker with progress bars
- AI task insights and recommendations
- Hours logged tracking
- Drag-and-drop task management

#### 3. Admin Dashboard
- User management table with sorting
- Project overview with budget tracking
- Real-time activity monitoring
- Analytics and performance metrics
- System alerts and notifications
- AI fraud detection simulation

### Interactive Components

- **Command Palette (⌘K / Ctrl+K)**: Quick navigation across the platform
- **Role Switcher**: Demo different user perspectives
- **Notification Center**: Real-time notification simulation
- **Animated Cards**: Hover effects and smooth transitions
- **Progress Indicators**: Animated progress bars
- **Status Badges**: Color-coded status indicators

### AI Features (Static Demo)

- Daily project summaries
- Task insights and recommendations
- Performance analytics
- Fraud detection simulation
- Smart recommendations

## 🎨 Design System

### Colors

- Primary: `#6A0DAD` (Royal Purple)
- Secondary: `#E9E4F9` (Soft Lavender)
- Success: `#4ADE80`
- Error: `#EF4444`
- Info: `#3B82F6`

### Typography

- Font Family: Inter
- Headers: Semi-Bold (600)
- Body: Medium (500)

### Spacing

- Base unit: 8px
- Rounded corners: 1rem (16px)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔑 Keyboard Shortcuts

- `⌘K` / `Ctrl+K`: Open command palette
- `ESC`: Close modals/dialogs
- `↑` `↓`: Navigate command palette
- `Enter`: Select command

## 🎭 Demo Features

All data in this application is static/mocked for demonstration purposes:

- Project management
- Task tracking
- Team collaboration
- File management
- Analytics and reporting
- AI-powered insights

## 📂 Project Structure

```
src/
├── components/
│   ├── dashboards/
│   │   ├── ClientDashboard.tsx
│   │   ├── FreelancerDashboard.tsx
│   │   └── AdminDashboard.tsx
│   ├── layout/
│   │   ├── MainLayout.tsx
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── ... (more UI components)
│   ├── CommandPalette.tsx
│   └── RoleSwitcher.tsx
├── lib/
│   ├── utils.ts
│   └── mockData.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🎯 Usage

1. **Switch Roles**: Use the role switcher in the bottom-right corner to view different dashboards
2. **Navigate**: Click sidebar items or use Command Palette (⌘K)
3. **Explore Features**: Hover over cards, click on projects, and interact with the UI
4. **Notifications**: Click the bell icon to view notifications
5. **Dark Mode**: Toggle theme with the moon/sun icon

## 🛠️ Customization

### Change Color Theme

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: "#6A0DAD", // Change this
    // ...
  }
}
```

### Add New Components

Use ShadCN/UI CLI or create custom components in `src/components/ui/`

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

This is a demo project, but feel free to fork and customize for your needs!

## 💡 Credits

Built with modern web technologies:
- React Team
- Vercel (Vite)
- Tailwind Labs
- Radix UI
- Framer Motion

---

**Note**: This is a static demonstration application. No real authentication, database, or backend services are included.
