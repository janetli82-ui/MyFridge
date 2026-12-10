# MyFridge

A mobile application designed to help users manage food in their fridge and freezer, keep track of expiry dates, and reduce food waste.

## Features

- User Authentication – Sign up and log in securely.
- Food Management – Add, edit, delete and manage food items.
- Fridge & Freezer – Organize food by storage location.
- Expiry Date Tracking – Keep track of food expiry dates and identify items that are expiring soon.
- Recipe Suggestions – Explore recipes based on available food.
- User Profile – Manage profile information and upload a profile picture.

## Screenshots

### Home
![Home Screen](screenshots/home.png)

### Fridge
![Fridge Screen](screenshots/fridge.png)

### Freezer
![Freezer Screen](screenshots/freezer.png)

### Recipes
![Recipes Screen](screenshots/recipes.png)

### Settings
![Settings Screen](screenshots/setting.png)

## Tech Stack

- React Native
- Expo
- TypeScript
- Expo Router
- Supabase
  - Authentication
  - PostgreSQL Database
  - Storage
- AsyncStorage

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go (for testing on a mobile device)

## Project Structure

```text
MyFridge/
├── assets/                   # Images and static assets
│   └── images/            
├── lib/                      # Shared libraries and utilities
│   ├─ query.ts 
│   ├─ supabase.js
│   ├─ useContext.ts   
├── screenshots/              # App screenshots
├── src/
│   ├── app/                  # App screens and navigation
│   │   ├── (tabs)/           # Main tab navigation
│   │   │    ├─ _layout.tsx
│   │   │    ├─ freezer.tsx
│   │   │    ├─ fridge.tsx
│   │   │    ├─ index.tsx
│   │   │    ├─settings.tsx
│   │   ├── _layout.tsx
│   │   ├── +not-found.tsx
│   │   ├── expiring.tsx
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── components/           # Reusable UI components
│   │   ├─ Header.tsx
│   │   ├─ ItemsCard.tsx
│   │   ├─ Reminder.tsx
│   │   ├─ SearchRecipes.tsx        
│   ├── context/              # React Context and user state
│   │   └── UserContext.tsx   
│   └── types/                # TypeScript type definitions
│       └── type.ts
├── .env                      # Environment variables (not committed)
├── .gitignore
├── app.json
├── package.json
├── package-lock.json
└── README.md
```

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/janetli82-ui/MyFridge.git
   ```

2. Navigate to the project folder:

   ```bash
   cd MyFridge
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure environment variables.

### Environment Variables

Create a `.env` file in the project root and add your Supabase configuration:

```env
EXPO_PUBLIC_SUPABASE_URL=https://xsbmtfftdsoqslfdxuaf.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_DcV1sE2sGzA28Pp3RT7JRQ_OOrbuRAb
EXPO_PUBLIC_API_ENDPOINT=https://www.themealdb.com/api/json/v1/1/
```

Use the exact environment variable names configured in the project.

Do not commit your `.env` file or expose private credentials.

### Run the Application

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code with Expo Go to run the application on your mobile device.

## Future Improvements

- Push notifications for expiry reminders.
- Additional recipe options.
- Multilingual support.

## Author

Developed as a personal mobile application project.