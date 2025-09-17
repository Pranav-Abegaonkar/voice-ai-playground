import React from "react";
import { WaveAvatar } from "./WaveAvatar";

interface MeetingContainerProps {
  onConnect: (agentType: string) => void;
  isConnecting: boolean;
  error?: string | null;
}

export const MeetingContainer: React.FC<MeetingContainerProps> = ({
  onConnect,
  isConnecting,
  error,
}) => {
  const [selectedAgentType, setSelectedAgentType] = React.useState<string>("realtime");

  const handleJoin = () => {
    onConnect(selectedAgentType);
  };

  return (
    <div className="meeting-container">
      <div className="meeting-content">
        {/* Agent Avatar with status text */}
        <div className="agent-display-container">
          <WaveAvatar isConnected={false} />
          <div className="agent-status-text">
            <div className="agent-mic-status">
              {isConnecting ? "Creating meeting..." : "Ready to join"}
            </div>
          </div>
        </div>

        {/* Agent Type Selection */}
        <div className="agent-selection">
          <label htmlFor="agent-type" className="agent-type-label">
            Agent Type:
          </label>
          <select
            id="agent-type"
            value={selectedAgentType}
            onChange={(e) => setSelectedAgentType(e.target.value)}
            className="agent-type-dropdown"
            disabled={isConnecting}
          >
            <option value="realtime">Realtime</option>
            <option value="cascading">Cascading</option>
          </select>
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Control Panel */}
        <div className="controls-panel">
          <button
            onClick={handleJoin}
            disabled={isConnecting}
            className={`join-button ${isConnecting ? "disabled" : ""}`}
          >
            {isConnecting ? "Creating Meeting..." : "Join Conversation"}
          </button>
        </div>
      </div>
    </div>
  );
};
