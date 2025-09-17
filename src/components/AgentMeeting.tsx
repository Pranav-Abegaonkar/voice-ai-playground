import React, { useState } from "react";
import { MeetingProvider } from "@videosdk.live/react-sdk";
import { MeetingContainer } from "./agent-meeting/MeetingContainer";
import { MeetingInterface } from "./agent-meeting/MeetingInterface";
import { getToken, createMeeting, dispatchAgent } from "../utils/api";

const AgentMeeting: React.FC = () => {
  const [meetingId, setMeetingId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoinMeeting = async (agentType: string) => {
    if (isConnecting) return;
    
    setIsConnecting(true);
    setError(null);

    try {
      // Step 1: Get token
      const authToken = await getToken();
      if (!authToken) {
        throw new Error("Failed to get authentication token");
      }

      // Step 2: Create meeting
      const { meetingId: newMeetingId, err: meetingError } = await createMeeting({ token: authToken });
      if (meetingError || !newMeetingId) {
        throw new Error(meetingError || "Failed to create meeting");
      }

      // Step 3: Dispatch agent based on selected type
      const agentId = agentType === "realtime" ? "Nrealtime" : "Ncascading";
      console.log(`Dispatching ${agentType} agent with ID: ${agentId}`);
      
      try {
        await dispatchAgent(agentId, newMeetingId, authToken);
        console.log("Agent dispatched successfully");
      } catch (dispatchError) {
        console.warn("Agent dispatch failed, but continuing with meeting:", dispatchError);
        // Don't throw here - we can still join the meeting even if agent dispatch fails
      }

      // Step 4: Set meeting details and connect
      setToken(authToken);
      setMeetingId(newMeetingId);
      setIsConnected(true);
      
      // Update URL with meeting details
      const newUrl = `${window.location.pathname}?token=${authToken}&meetingId=${newMeetingId}`;
      window.history.pushState({}, "", newUrl);

    } catch (err) {
      console.error("Error joining meeting:", err);
      setError(err instanceof Error ? err.message : "Failed to join meeting");
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setIsConnecting(false);
    setMeetingId(null);
    setToken(null);
    setError(null);
    // Clear URL parameters
    window.history.pushState({}, "", window.location.pathname);
  };

  // If we have meeting details, render the meeting provider
  if (meetingId && token) {
    return (
      <MeetingProvider
        config={{
          meetingId,
          micEnabled: true,
          webcamEnabled: false,
          name: "User",
          debugMode: false,
          multiStream: false,
        }}
        token={token}
        reinitialiseMeetingOnConfigChange={false}
        joinWithoutUserInteraction={false}
      >
        {isConnected ? (
          <MeetingInterface
            meetingId={meetingId}
            onDisconnect={handleDisconnect}
          />
        ) : (
          <MeetingContainer
            onConnect={handleJoinMeeting}
            isConnecting={isConnecting}
            error={error}
          />
        )}
      </MeetingProvider>
    );
  }

  // Show landing page with Join button
  return (
    <MeetingContainer 
      onConnect={handleJoinMeeting} 
      isConnecting={isConnecting}
      error={error}
    />
  );
};

export default AgentMeeting;
