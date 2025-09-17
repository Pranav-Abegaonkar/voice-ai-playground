const API_BASE_URL = "https://api.videosdk.live";
const VIDEOSDK_TOKEN = process.env.REACT_APP_VIDEOSDK_TOKEN;
const API_AUTH_URL = process.env.REACT_APP_AUTH_URL;

export const getToken = async () => {
  console.log("Getting token...");
  console.log("VIDEOSDK_TOKEN exists:", !!VIDEOSDK_TOKEN);
  console.log("API_AUTH_URL exists:", !!API_AUTH_URL);
  
  if (VIDEOSDK_TOKEN && API_AUTH_URL) {
    console.error(
      "Error: Provide only ONE PARAMETER - either Token or Auth API"
    );
    return null;
  } else if (VIDEOSDK_TOKEN) {
    console.log("Using VideoSDK token");
    return VIDEOSDK_TOKEN;
  } else if (API_AUTH_URL) {
    console.log("Fetching token from auth server");
    const res = await fetch(`${API_AUTH_URL}/get-token`, {
      method: "GET",
    });
    const { token } = await res.json();
    return token;
  } else {
    console.error("Error: Please add a token or Auth Server URL");
    return null;
  }
};

export const createMeeting = async ({ token }: { token: string }) => {
  const url = `${API_BASE_URL}/v2/rooms`;
  const options = {
    method: "POST",
    headers: { Authorization: token, "Content-Type": "application/json" },
    body: JSON.stringify({
      "geoFence":"us002"
    }),
  };

  const response = await fetch(url, options)
  const data = await response.json()

  if (data.roomId) {
    return { meetingId: data.roomId, err: null }
  } else {
    return { meetingId: null, err: data.error }
  }
};

export const validateMeeting = async ({ roomId, token }: { roomId: string, token: string }) => {
  const url = `${API_BASE_URL}/v2/rooms/validate/${roomId}`;

  const options = {
    method: "GET",
    headers: { Authorization: token, "Content-Type": "application/json" },
  };

  const response = await fetch(url, options)

  if (response.status === 400) {
    const data = await response.text()
    return { meetingId: null, err: data }
  }

  const data = await response.json()

  if (data.roomId) {
    return { meetingId: data.roomId, err: null }
  } else {
    return { meetingId: null, err: data.error }
  }
};

export const dispatchAgent = async (agentId: string, meetingId: string, authToken: string) => {
  console.log("Dispatching agent...");
  console.log("Agent ID:", agentId);
  console.log("Meeting ID:", meetingId);
  
  const response = await fetch("https://api.videosdk.live/v2/agent/dispatch", {
    method: "POST",
    headers: {
      Authorization: authToken,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      agentId: agentId,
      meetingId: meetingId,
    }),
  });

  console.log("Dispatch response status:", response.status);
  const result = await response.json();
  console.log("Dispatch response:", result);
  
  return result;
};
