# AI Agent Meeting Setup

This application has been modified to use a simplified flow where users can join a meeting with a single "Join Conversation" button.

## Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
# VideoSDK Configuration
# Choose ONE of the following options:

# Option 1: Direct token (recommended for development)
REACT_APP_VIDEOSDK_TOKEN=your_videosdk_token_here

# Option 2: Auth server URL (for production)
# REACT_APP_AUTH_URL=https://your-auth-server.com

# Agent Configuration
REACT_APP_AGENT_ID=your_agent_id_here
```

## How It Works

1. **Landing Page**: Users see a simple interface with:
   - Agent type dropdown (Realtime/Cascading)
   - "Join Conversation" button
2. **Join Flow**: When clicked, the app:
   - Gets authentication token from VideoSDK
   - Creates a new meeting
   - Dispatches the selected agent type (Nrealtime or Ncascading) to the meeting
   - Joins the user to the meeting
3. **Meeting Interface**: User enters the video meeting with the AI agent

## Testing the Flow

1. **Set up environment variables**:
   - Add your VideoSDK token to `REACT_APP_VIDEOSDK_TOKEN`
   - Add your agent ID to `REACT_APP_AGENT_ID`

2. **Start the application**:
   ```bash
   npm start
   ```

3. **Test the flow**:
   - Select agent type (Realtime or Cascading) from dropdown
   - Click "Join Conversation" button
   - The app should create a meeting and dispatch the selected agent
   - You should enter the meeting interface

## Troubleshooting

- **"Failed to get authentication token"**: Check your `REACT_APP_VIDEOSDK_TOKEN` or `REACT_APP_AUTH_URL`
- **"Failed to create meeting"**: Verify your VideoSDK token has meeting creation permissions
- **Agent not joining**: Check your `REACT_APP_AGENT_ID` is correct

## API Functions

The app uses these API functions (in `src/utils/api.ts`):
- `getToken()`: Gets authentication token
- `createMeeting()`: Creates a new VideoSDK meeting
- `dispatchAgent()`: Dispatches an AI agent to the meeting
- `validateMeeting()`: Validates if a meeting exists
