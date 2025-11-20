# Sirion Invoice Intelligence Workspace

A responsive web UI for invoice intelligence with AI-powered natural language filtering.

## Features

- **AI Copilot Panel**: Interactive assistant with step cards, quick actions, and natural language input
- **Invoice Dashboard**: Summary metrics, filter bar, and visual charts
- **Natural Language Processing**: Filter invoices using conversational queries like "show me invoices due this month"
- **Responsive Design**: Mobile-first layout that adapts to different screen sizes
- **Modern Stack**: React + TypeScript + Tailwind CSS + Vite

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## Architecture

### Components

- `AICopilot`: Left panel with AI assistant interface
- `InvoiceDashboard`: Right panel with metrics and charts
- `SummaryTiles`: Metric tiles with delta indicators
- `FilterBar`: Invoice filtering controls
- `Charts`: Visualizations using Recharts

### Data Flow

1. User enters a query in the AI Copilot input
2. `processNaturalLanguageQuery()` in `utils/nlpFilter.ts` processes the query
3. Dashboard state updates with filtered data
4. All components re-render with new metrics and charts

### Future Enhancements

- Replace `processNaturalLanguageQuery()` with real AI/LLM integration
- Add more filter patterns and query types
- Implement real-time invoice data fetching
- Add user authentication and personalization

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Chart visualizations
- **Vite** - Build tool and dev server

