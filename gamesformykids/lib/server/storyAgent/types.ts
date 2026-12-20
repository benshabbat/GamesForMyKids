export interface StoryResponse {
  storyText: string;
  choices: string[];
  imagePrompt: string;
  isEnding: boolean;
}

export interface StoryAgentRequest {
  history: { role: 'user' | 'model'; parts: { text: string }[] }[];
  userChoice?: string;
}

export interface StoryAgentResponse {
  success: boolean;
  agentResponse?: StoryResponse;
  actionTriggered?: 'awardPointsToUser';
  actionData?: { status: string; newPointsBalance: number };
  error?: string;
}
