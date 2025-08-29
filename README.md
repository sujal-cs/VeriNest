
# VeriNest

A trusted, brokerage-free student housing app for India, built with Expo Router and React Native.


## 🚀 Getting Started

**Clone the repository:**
```
git clone https://github.com/sujal-cs/VeriNest.git
cd VeriNest
```

**Install dependencies (recommended: use yarn):**
```
yarn install
```
Or if you prefer npm:
```
npm install
```

**Install any Expo SDK-required packages:**
```
npx expo install <package-name>
# Example:
npx expo install expo-router expo-linking react-native-safe-area-context
```

## 🏃‍♂️ Running the App

**Start Metro Bundler (clearing cache recommended):**
```
npx expo start --clear
```
Or simply:
```
yarn expo start
```

**Then:**
- Press `a` to open on Android emulator/device
- Press `i` to open on iOS simulator (macOS only)
- Or scan the QR code in your terminal with the Expo Go app on your phone

**To run in your browser:**
```
npx expo start --web
```

## ⚠️ Troubleshooting

- If you see errors about missing packages, install them using:
  ```
  npx expo install <package-name>
  ```
- If you see warnings about Expo CLI versions or dependencies, run:
  ```
  npx expo doctor --fix-dependencies
  ```
- Ensure you are using Node.js v18 or newer for best compatibility.

## 🗂️ Folder Structure

```
VeriNest/
├── 📄 package.json                    
├── 📄 App.tsx                         
├── 📄 README.md                       
├── 📂 src/                            
│   ├── 📂 constants/                  
│   │   └── 📄 colors.ts              
│   │
│   ├── 📂 screens/                    
│   │   ├── 📂 common/                 
│   │   │   ├── 📄 SplashScreen.tsx   
│   │   │   └── 📄 LoginScreen.tsx     
│   │   │
│   │   ├── 📂 student/                
│   │   │   └── 📄 HomeScreen.tsx      
│   │   │
│   │   └── 📂 owner/                  
│   │       └── 📄 OwnerDashboardScreen.tsx
│   │
│   └── 📂 navigation/                 
│       ├── 📄 StudentNavigator.tsx    
│       └── 📄 OwnerNavigator.tsx      
│
├── 📂 android/                        
├── 📂 ios/                            
└── 📂 node_modules/                   

```

## 💡 Notes

- This project uses [Expo Router](https://expo.github.io/router/docs) for modern, file-based navigation.
- Code is primarily in TypeScript and follows best practices for React Native and Expo.

## ✏️ Contribution

Feel free to fork and improve this app. Pull requests are welcome!

---


## 🔗 Links
[![portfolio](https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white)](https://sujal-lokhande-portfolio.vercel.app)
[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sujal-lokhande-s70/)
[![twitter](https://img.shields.io/badge/twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://x.com/endermanCS)

Made with ❤️ by [@sujal-cs](https://github.com/sujal-cs) 

```
(https://github.com/sujal-cs/VeriNest)
sujallokahdnde70@gmail.com
```