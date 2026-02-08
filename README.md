# Teddy Day Valentine Web App 🧸

A cozy, warm, and interactive Valentine's Day web app built with React, Vite, and Framer Motion.

## 🚀 Deployment Guide

This project is "Deployment Ready". You can deploy it easily using **Vercel** or **Netlify**.

### Option 1: Deploy to Vercel (Recommended)
1.  **Push to GitHub**:
    *   Initialize a git repository: `git init`
    *   Add files: `git add .`
    *   Commit: `git commit -m "Initial commit"`
    *   Push to a new repository on GitHub.
2.  **Import to Vercel**:
    *   Go to [Vercel](https://vercel.com).
    *   Click "Add New..." -> "Project".
    *   Import your GitHub repository.
    *   **Framework Preset**: It should automatically detect `Vite`.
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`
    *   Click **Deploy**.

### Option 2: Deploy to Netlify
1.  **Push to GitHub** (same as above).
2.  **Import to Netlify**:
    *   Go to [Netlify](https://www.netlify.com/).
    *   "Add new site" -> "Import an existing project".
    *   Connect to GitHub and pick your repo.
    *   **Build Command**: `npm run build`
    *   **Publish directory**: `dist`
    *   Click **Deploy Site**.

### Option 3: Manual Upload (Netlify Drop)
1.  Run `npm run build` locally.
2.  This creates a `dist` folder in your project.
3.  Go to [Netlify Drop](https://app.netlify.com/drop).
4.  Drag and drop the `dist` folder there.

## 🖼️ Customization
*   **Photo**: To change the photo in the final frame, replace `public/cuddle.jpg` with your own image (keep the name `cuddle.jpg`).

## 🛠️ Local Development
1.  Install dependencies: `npm install`
2.  Start dev server: `npm run dev`
