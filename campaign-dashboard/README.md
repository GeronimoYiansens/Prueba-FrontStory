# Campaign Dashboard

A React-based campaign management dashboard built with Next.js that allows users to track and manage marketing campaigns with real-time performance metrics.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server (Make sure the terminal is on the campaign-dashboard directory):
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding a Campaign
1. Click the "Add Campaign" button
2. Fill in the campaign details
3. Click "Add Campaign" to save

### Sorting Campaigns
- Click any column header to sort
- Click again to reverse sort order
- Active sort column shows an arrow indicator

### Deleting a Campaign
1. Hover over a campaign row
2. Click the trash icon on the far right corner
3. Click again to confirm deletion

## Local Storage

Data is automatically saved to `localStorage` under the key `campaign-dashboard-data`. Sample data is loaded on first visit.
