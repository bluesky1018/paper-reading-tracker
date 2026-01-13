# Paper Reading Tracker

A clean, academic-style personal website for tracking and managing your paper reading list. Built with React, Tailwind CSS, and designed with the "Swiss Style" philosophy.

## Features

- **Paper List**: Clean, tabular-style display of your reading list.
- **Search & Filter**: Instantly filter papers by title, author, tag, or reading status.
- **Detailed View**: Click on any paper to view abstract, notes, and more details in a side panel.
- **Responsive Design**: Works perfectly on desktop and mobile.
- **Swiss Style Design**: Minimalist, content-focused interface with high legibility.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Adding Papers

Currently, the paper data is stored in `client/src/lib/types.ts`. To add new papers, simply edit the `MOCK_PAPERS` array in that file.

Example:
```typescript
{
  id: '6',
  title: 'Your New Paper Title',
  authors: ['Author One', 'Author Two'],
  venue: 'CVPR',
  year: 2024,
  abstract: 'Abstract of the paper...',
  tags: ['CV', 'New Topic'],
  readStatus: 'unread', // 'unread' | 'reading' | 'read'
  link: 'https://arxiv.org/abs/xxxx.xxxxx',
  addedAt: '2024-01-01T10:00:00Z'
}
```

## Deployment to GitHub Pages

This project is pre-configured for automatic deployment to GitHub Pages using GitHub Actions.

### Steps:

1. **Create a new repository** on GitHub.
2. **Push this code** to your new repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Go to your repository **Settings**.
   - Click on **Pages** in the left sidebar.
   - Under **Build and deployment**, select **GitHub Actions** as the source.
   - (The workflow file `.github/workflows/deploy.yml` will automatically handle the rest).

4. **Wait for the Action**:
   - Go to the **Actions** tab in your repository.
   - You should see a workflow running. Once it completes (green checkmark), your site is live!
   - The URL will be `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`.

## Customization

- **Colors**: Edit `client/src/index.css` to change the color palette.
- **Components**: UI components are located in `client/src/components/`.
- **Pages**: Main page logic is in `client/src/pages/Home.tsx`.
