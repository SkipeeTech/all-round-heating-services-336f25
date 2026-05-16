import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import { siteData } from "./config/siteData";
import { prefetchSiteFontStyles } from "./app/utils/site-font-loader";
import "./styles/index.css";

prefetchSiteFontStyles(siteData?.fontFamily);

const isDev = process.env.NODE_ENV === "development";

if (isDev) {
  console.log("[MAIN] 🚀 Application starting...");
  console.log("[MAIN] 📍 Current URL:", window.location.href);
}

try {
  const bootstrapTitle =
    (typeof siteData?.pageTitle === "string" && siteData.pageTitle.trim()) ||
    (typeof siteData?.businessName === "string" && siteData.businessName.trim()) ||
    "Website";
  document.title = bootstrapTitle;

  const rootElement = document.getElementById("root");
  if (isDev) {
    console.log("[MAIN] 🔍 Root element:", rootElement ? "found" : "NOT FOUND");
  }

  if (!rootElement) {
    throw new Error("Root element with id 'root' not found in DOM");
  }

  if (isDev) {
    console.log("[MAIN] 🎨 Creating React root...");
  }
  const root = createRoot(rootElement);
  
  if (isDev) {
    console.log("[MAIN] 🎬 Rendering App component...");
  }
  root.render(<App />);
  
  if (isDev) {
    console.log("[MAIN] ✅ Application rendered successfully");
  }
} catch (error) {
  console.error("[MAIN] ❌ CRITICAL ERROR during application initialization:", error);
  console.error("[MAIN] ❌ Error details:", {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    name: error instanceof Error ? error.name : undefined,
  });

  // Try to show error in DOM
  const rootElement = document.getElementById("root");
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 2rem; text-align: center; font-family: system-ui, sans-serif;">
        <h1 style="color: #dc2626;">Application Initialization Error</h1>
        <p>Failed to start the application. Please check the console for details.</p>
        <pre style="text-align: left; background: #f5f5f5; padding: 1rem; border-radius: 4px; overflow: auto;">
          ${error instanceof Error ? error.message : String(error)}
        </pre>
      </div>
    `;
  }
}