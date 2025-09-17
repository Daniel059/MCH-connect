# MCH Connect

A mobile-first maternal and child health platform designed for rural regions of Kenya, helping pregnant women, new mothers, and single fathers access accurate and timely health information.

## Features

- 📱 **Responsive Design**: Desktop-first design that transforms appropriately for mobile and tablet devices
- 🔐 **Authentication**: Phone-based login with comprehensive signup process
- 👩‍⚕️ **Pregnancy Tracking**: Comprehensive pregnancy care content organized by trimesters
- 👶 **Child Development**: Milestone tracking and development resources
- 📅 **Appointment Management**: Schedule and manage healthcare appointments
- 📚 **Educational Resources**: Health information and guides
- 💬 **AI Health Chat**: AI-powered health consultation system
- 👥 **Community Support**: Connect with other parents and caregivers
- 👤 **Profile Management**: Complete mother and child profile system
- 🌍 **Cultural Sensitivity**: Designed with local language support considerations

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4 with custom neon theme
- **Icons**: Lucide React
- **Charts**: Recharts
- **UI Components**: Custom component library built on shadcn/ui
- **Build Tool**: Vite
- **Animations**: Motion (formerly Framer Motion)

## Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (version 18.0.0 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone or download this project** to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd mch-connect
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```
   or if you prefer yarn:
   ```bash
   yarn install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   or with yarn:
   ```bash
   yarn dev
   ```

5. **Open your browser** and visit `http://localhost:3000`

### Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
mch-connect/
├── src/
│   ├── main.tsx              # Application entry point
│   └── styles/
│       └── globals.css       # Global styles and design tokens
├── components/
│   ├── auth/                 # Authentication components
│   ├── ui/                   # Reusable UI components
│   ├── figma/               # Figma integration components
│   └── *.tsx                # Page components
├── App.tsx                   # Main application component
├── package.json              # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Usage

### Authentication
- Create a new account with parent name, child name, email, phone, and password
- Login with phone number and password
- Logout from the profile page

### Navigation
- **Desktop**: Fixed sidebar navigation with full labels
- **Tablet**: Top navigation bar with horizontal menu
- **Mobile**: Bottom navigation bar with essential features

### Core Features
- **Dashboard**: Overview of health metrics and quick actions
- **Appointments**: Manage healthcare appointments
- **Child Development**: Track milestones and development
- **Health Resources**: Educational content and guides
- **Health Chat**: AI-powered health consultations
- **Community Support**: Connect with other caregivers
- **Profile**: Manage personal and child information

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Design System

The project uses a custom design system built on Tailwind CSS v4 with:
- Custom CSS variables for theming
- Neon-themed sidebar navigation
- Responsive typography system
- Dark mode support
- Custom utility classes for neon effects

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or open an issue in the repository.