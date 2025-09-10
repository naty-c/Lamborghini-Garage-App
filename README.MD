# 🏎️ 💨 Lamborghini Garage — React Native Demo App 

Buckle up and get ready for a quick and fun demo of API consumption with a Lamborghini theme. Developed with React Native + TypeScript, this mobile app demonstrates image processing, navigation, and a short celebratory flow after a dream car purchase.

⚙️ Keywords: `React Native` · `TypeScript` · `React Navigation` · `Expo` · `Axios` · `Mobile`  


## 🏁 About the Project

**Lamborghini Garage** is a compact demo app that shows car cards (brand, name, photo and price) and a minimal purchase flow. When the user taps 'Buy Me', a festive “Congrats” screen celebrates the purchase. It's a mobile app created as part of the **Mobile Developer Bootcamp** by [DIO](https://www.dio.me), guided by professor Felipão instructions. 

## 🛞 Features  

- 🏠 **Garage Screen**: with a card view (brand, name, remote image, price) for each car. 
- ⭐ **Reward Screen**: congrats screen with playful Lamborghini-themed message and a Back Button.
- 🎨 **Theme Style**: global colors, fonts, and styles .  
- ⛵︎ **Navigation**: stack navigation with screen transition animation.  
- 📚 **API**: fetch car data/images via Axios from a simulated API.
- ⚡ Built with **React Native + TypeScript + Expo + Axios**

## 🚦 Preview  

| Garage | Reward | 
|:----------:|:----------:|
| ![App Screenshot](./src/assets/garage-screen.png) | ![App Screenshot](./src/assets/reward-screen.png) |

## 🔧 Inside the Tech Box

- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [React Navigation](https://reactnavigation.org/)  
- [Expo Vector Icons](https://docs.expo.dev/guides/icons/)  
- [Axios](https://axios-http.com/)

## 📂 Basic Structure

```text
Lamborghini-Garage-App/
┣ 📂 src/
┃ ┣ 📂 api/          # API calls
┃ ┣ 📂 assets/       # Logo & prints
┃ ┣ 📂 components/   # Reusable UI elements
┃ ┣ 📂 constants/    # Simulating API data 
┃ ┣ 📂 screens/      # Main app screens
┃ ┣ 📂 styles/       # Theme style 
┣ App.tsx            # Entry point
┣ package.json
┗ tsconfig.json
```

## ⚙️ Ignite the Engine — clone & run locally

```bash
# 1. Clone the repository
git clone https://github.com/naty-c/Lamborghini-Garage-App

# 2. Go to project folder
cd Lamborghini-Garage-App

# 3. Install dependencies
npm install 

npm install axios

npm install @react-navigation/native
npm install @react-navigation/native-stack

# 4. Run the app & Have fun :)
npm run start
```

💡 **Tip:** Use VSCode **R Component** extension for a more productive Lamborghini setup + **Expo** or **Android Studio** for tests.

### Additional Notes

✨ If your project loads car images from a remote base URL, check the CAR_ASSETS_BASE_URL used in the code (adjust to your mock server or hosting). ✨
