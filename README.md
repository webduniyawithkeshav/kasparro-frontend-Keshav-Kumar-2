# Kasparro 🚀
**The First SEO Platform for the AI Era**

> "Traditional SEO tools cannot see how LLMs perceive your brand; Kasparro reveals your standing in ChatGPT, Gemini, and Perplexity."

## 🌟 Why This Exists? (The "Why")

We built Kasparro because the search landscape is shifting under our feet. For decades, SEO was about "10 blue links" on a search results page. You optimized for keywords, backlinks, and click-through rates.

**But today, users aren't just searching—they're asking.**

When a user asks ChatGPT, "What's the best CRM for small business?", the answer isn't a list of links; it's a generated summary. If an LLM doesn't "know" your brand, or "thinks" poorly of it, you don't just lose a ranking—you cease to exist in the conversation.

Kasparro is designed to solve this **"AI Visibility Gap"**. It moves beyond keywords to measure **Share of Voice**, **Sentiment**, and **Entity citation** within generative AI outputs.

---

## 🛠️ Tech Stack & Decisions

We didn't just pick popular tools; we chose a stack that mirrors the speed and intelligence of the problem we're solving.

### ⚡ **Next.js 14 (App Router)**
**Why?**
We need a framework that is as performant as it is SEO-friendly (yes, we still care about traditional SEO!). The App Router gives us Server Components by default, meaning our heavy data fetching (for audit reports and analytics) happens on the server, keeping the client bundle tiny and the experience snappy.

### 🎨 **Tailwind CSS**
**Why?**
Speed and Consistency. Building a complex dashboard with custom CSS is a maintenance nightmare. Tailwind allows us to prototype the "premium" feel (gradients, dark mode, glassmorphism) rapidly while ensuring our design system (spacing, colors, typography) remains consistent across every component.

### 📘 **TypeScript**
**Why?**
This application deals with complex data structures—Audit Reports, Module Scores, Brand Entities. TypeScript ensures our data flow is predictable. We can't afford runtime errors when analyzing critical brand metrics. It acts as our first line of defense against bugs.

### 🐻 **Zustand**
**Why?**
We needed state management, but Redux is often too much boilerplate for our needs. Zustand is tiny, hook-based, and perfect for managing global states like "Selected Brand" or "Current Audit Module" without wrapping our entire app in complex providers. It keeps our state logic simple and our components clean.

---

## ✨ Key Features

### 🔍 **AI Audit Core**
The heart of the platform. We break down your brand's AI presence into actionable modules:
- **AI Visibility Score**: How often do models talk about you?
- **Sentiment Analysis**: Do they talk about you positively?
- **Citation Integrity**: Are they getting your facts right?
- **Gaps & Hallucinations**: Are they making things up?

### 🏢 **Multi-Brand Workspace**
Manage multiple brands or clients from a single interface. Whether you are tracking your own product (`Kasparro`) or a competitor, switch contexts instantly via the sidebar.

### 📊 **Intelligent Dashboard**
A unified view of your "AI SEO" health. We prioritize insights over raw data—telling you *what* to fix, not just what's broken.

---

## 🚀 Getting Started

Ready to see how the AI world sees you? Let's run this locally.

1.  **Clone the repository**
    ```bash
    git clone https://github.com/webduniyawithkeshav/kasparro-frontend-Keshav-Kumar.git
    cd frontend_kes
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Visit [http://localhost:3000](http://localhost:3000) to see the app in action.

---

## 📁 Project Structure

- **`/src/app`**: Feature-based routing (Dashboard, Audit, Platform pages).
- **`/src/components`**: Reusable UI blocks (Layouts, Cards, Charts).
- **`/src/store`**: Global state logic (Zustand stores).
- **`/src/data`**: Types and Mock data for independent development.
- updates
- Based on the feedback, I focused on improving API readiness, data clarity, and interaction polish without increasing scope or adding backend complexity. The goal was to make the system feel more extensible and     product-ready while keeping the assignment constraints intact

---
*Built with ❤️ (and a lot of coffee) by Keshav Kumar.*
