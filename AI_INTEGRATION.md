# AI Copilot Integration with Dashboard

## How It Works

The Invoice Intelligence Workspace now has a fully integrated AI copilot that can update the dashboard based on AI responses.

### Architecture

```
Quick Query Button Click
    ↓
1. Send query to Relevance AI iframe (postMessage)
    ↓
2. Relevance AI processes the query
    ↓
3. AI response sent back via postMessage
    ↓
4. Response parsed by aiResponseParser.ts
    ↓
5. Dashboard state updated with new data
    ↓
6. Dashboard re-renders with filtered/analyzed data
```

### Key Components

#### 1. AICopilot.tsx
- **Quick Query Buttons**: Send predefined queries to the AI
- **PostMessage Integration**: Sends messages to Relevance AI iframe
- **Message Listener**: Listens for responses from the AI
- **Fallback Logic**: Updates dashboard immediately while waiting for AI

#### 2. aiResponseParser.ts
- **Pattern Matching**: Extracts intent from AI responses
- **Dashboard State Mapping**: Creates appropriate dashboard states based on queries
- **Insight Extraction**: Pulls out numbers, vendors, amounts from text

#### 3. App.tsx
- **State Management**: Manages dashboard state
- **Event Handlers**: 
  - `handleQuerySubmit`: Quick update based on query text
  - `handleAIResponse`: Update based on actual AI response

### Supported Query Types

1. **"Show me invoices due this month"**
   - Filters to invoices due in current month
   - Updates metrics to show smaller subset
   - Changes chart data

2. **"Which vendor is overbilling the most this quarter"**
   - Focuses on high-risk vendors
   - Increases potential savings metric
   - Highlights vendor-specific data

3. **"Were SLAs breached for any contract last month"**
   - Shows contracts with SLA issues
   - Increases flagged/high-risk counts

### How to Extend

#### Add New Query Patterns

Edit `src/utils/aiResponseParser.ts`:

```typescript
// Add new pattern matching
if (lowerResponse.includes('your-new-pattern')) {
  return {
    ...customDashboardState,
    filterApplied: 'Your custom filter description',
  };
}
```

#### Handle Different AI Response Formats

Edit the message listener in `src/components/AICopilot.tsx`:

```typescript
if (event.data.type === 'your-custom-type') {
  // Handle your custom message format
  onAIResponse(event.data.customField);
}
```

#### Add New Dashboard States

Edit `src/data.ts` to add pre-configured dashboard states for different scenarios.

### Testing

Open browser console (F12) to see:
- `Received message from Relevance AI:` - Raw messages from iframe
- `AI Response received:` - Parsed response text
- `Updating dashboard with AI response data:` - Dashboard state changes

### Limitations

1. **Cross-Origin Communication**: Some browsers may restrict iframe postMessage
2. **Response Format**: Relevance AI's message format may vary
3. **Fallback Mode**: Currently uses immediate pattern matching as fallback

### Future Enhancements

- [ ] Real-time streaming of AI responses
- [ ] More sophisticated NLP parsing
- [ ] Historical query tracking
- [ ] Custom dashboard state generation from AI
- [ ] Multi-language support
- [ ] Voice query integration

