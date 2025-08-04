# 🍳 SmartRecipe

Welcome to **SmartRecipe**, an intelligent recipe finder application that helps you discover amazing meals you can create with the ingredients you already have. This project was beautifully crafted by **Dreshney Masunga**.

![SmartRecipe Banner](https://placehold.co/1200x400.png?text=SmartRecipe+App)
*<p align="center">Replace this placeholder with a screenshot of your app!</p>*

---

## ✨ The Vision: Modern & Luxurious

SmartRecipe is designed with a "less is more" philosophy, wrapped in a sophisticated and luxurious dark theme. The goal was to create an interface that feels both professional and inspiring, making your recipe discovery journey a delight.

- **Color Palette**: A deep, dark background contrasted with a vibrant primary color creates a visually stunning and easy-to-read interface, even in low-light conditions.
- **Typography**: We use a combination of the elegant `Playfair Display` for headlines and the clean `Inter` for body text, ensuring perfect readability and a touch of class.
- **Layout**: A clean, card-based layout keeps information organized and scannable. Generous spacing and subtle animations provide a fluid and intuitive user experience.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Genkit_AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Genkit AI"/>
</p>

---

## 🚀 How It Works

SmartRecipe leverages the power of AI to act as your personal chef. The workflow is simple yet powerful:

```mermaid
graph TD
    A[Start] --> B{Enter Your Ingredients};
    B --> C{Get AI Suggestions?};
    C -->|Yes| D[AI suggests complementary items];
    D --> E[Add to your list];
    C -->|No| F[Click "Find Recipes"];
    E --> F;
    F --> G[⚡️ AI Generates Recipes];
    G --> H[Display Results];
    H --> I{Filter & Sort};
    I --> J[Click on a Recipe Card];
    J --> K[📖 View Full Recipe in a Modal];
    K --> L[End];

    style A fill:#0A0A0A,stroke:#333,stroke-width:2px,color:#fff
    style L fill:#0A0A0A,stroke:#333,stroke-width:2px,color:#fff
    style B fill:#217.2-91.2%-59.8%,color:#fff
    style G fill:#217.2-91.2%-59.8%,color:#fff
```

1.  **Your Pantry, Your Rules**: Start by entering the ingredients you have on hand in the "Your Pantry" section.
2.  **AI-Powered Suggestions**: Not sure what else you might need? Click the "AI Suggestions" button, and our AI will recommend other ingredients that would go well with what you already have.
3.  **Find Recipes**: Once your list is ready, hit "Find Recipes". The app sends your ingredients to a backend powered by **Google's Genkit AI**.
4.  **Delicious Results**: The AI analyzes your list and returns a curated collection of 3-6 creative and delicious recipes, complete with stunning images, nutritional information, and step-by-step instructions.
5.  **Refine Your Search**: Use the powerful filtering options to narrow down the results by cuisine, diet (Vegan, Gluten-Free, etc.), or even maximum calorie count.
6.  **Dive In**: Click on any recipe card to open a beautiful, detailed view with everything you need to know to get cooking.

---

## 🛠️ Technology Stack

This application is built with a modern, robust, and scalable tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Library**: [React](https://reactjs.org/)
- **AI Integration**: [Google's Genkit](https://firebase.google.com/docs/genkit)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Type Checking**: [TypeScript](https://www.typescriptlang.org/)

---

Thank you for checking out SmartRecipe! 💖
