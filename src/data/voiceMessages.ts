export type VoiceMessage = {
  id: string;
  conversationId: string;
  senderId: string;
  duration: number; // in seconds
  audioBlob?: Blob; // In real app, this would be a URL to audio file
  waveformData: number[]; // Amplitude data for visualization
  timestamp: Date;
  isPlayed: boolean;
};

const STORAGE_KEY = 'callitlife_voice_messages';

// Load voice messages from localStorage
export function loadVoiceMessages(): VoiceMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((vm: any) => ({
      ...vm,
      timestamp: new Date(vm.timestamp),
    }));
  } catch {
    return [];
  }
}

// Save voice messages to localStorage
function saveVoiceMessages(messages: VoiceMessage[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Silently fail
  }
}

// Add a voice message
export function addVoiceMessage(
  conversationId: string,
  senderId: string,
  duration: number,
  waveformData: number[]
): VoiceMessage {
  const newMessage: VoiceMessage = {
    id: `voice-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    conversationId,
    senderId,
    duration,
    waveformData,
    timestamp: new Date(),
    isPlayed: false,
  };

  const messages = loadVoiceMessages();
  messages.push(newMessage);
  saveVoiceMessages(messages);

  return newMessage;
}

// Mark voice message as played
export function markVoiceMessageAsPlayed(messageId: string) {
  const messages = loadVoiceMessages();
  const message = messages.find(m => m.id === messageId);
  if (message) {
    message.isPlayed = true;
    saveVoiceMessages(messages);
  }
}

// Get voice messages for a conversation
export function getVoiceMessagesForConversation(conversationId: string): VoiceMessage[] {
  return loadVoiceMessages().filter(m => m.conversationId === conversationId);
}

// Generate random waveform data (mock)
export function generateMockWaveform(duration: number): number[] {
  const samples = Math.floor(duration * 10); // 10 samples per second
  return Array.from({ length: samples }, () => Math.random() * 100);
}
