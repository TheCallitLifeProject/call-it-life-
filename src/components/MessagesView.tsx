import { useState, useEffect } from 'react';
import { MessageCircle, Mic, Image as ImageIcon, Smile, Paperclip, ChevronLeft, MoreVertical, Heart, ThumbsUp, Laugh } from 'lucide-react';
import { VoiceMessageBubble } from './VoiceMessageBubble';
import { VoiceRecorder } from './VoiceRecorder';
import { VoiceMessagePlayer } from './VoiceMessagePlayer';
import { BlockReportModal } from './BlockReportModal';
import type { User } from '../data/mockUsers';
import { MOCK_USERS } from '../data/mockUsers';
import { 
  getAllConversations, 
  getConversation, 
  addMessage, 
  markConversationAsRead,
  createMockConversations,
  type Conversation,
  type Message
} from '../data/conversations';
import { 
  toggleReaction, 
  groupReactionsByEmoji, 
  REACTION_EMOJIS 
} from '../data/messageReactions';
import { isUserBlocked } from '../data/blockedUsers';
import { toast } from 'sonner@2.0.3';
import { addNotification } from '../data/notifications';

export function MessagesView() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [currentMessages, setCurrentMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [showTextInput, setShowTextInput] = useState(false);
  const [textMessage, setTextMessage] = useState('');
  const [voiceRecorder, setVoiceRecorder] = useState<VoiceRecorder | null>(null);
  const [voiceMessages, setVoiceMessages] = useState<VoiceMessage[]>([]);
  const [blockReportModalOpen, setBlockReportModalOpen] = useState(false);
  const [blockedUser, setBlockedUser] = useState<User | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);

  // Common emojis for quick access
  const quickEmojis = ['😊', '😂', '❤️', '👍', '🎉', '😍', '🤔', '😢', '🙏', '🔥', '✨', '💯', '👏', '🌟', '💪', '😎', '🥰', '😅', '🤗', '💖'];

  // Load conversations on mount and create mock data if needed
  useEffect(() => {
    createMockConversations();
    loadAllConversations();
  }, []);

  // Load conversations and messages for selected user
  useEffect(() => {
    if (selectedUser) {
      const conv = getConversation(selectedUser.id);
      setCurrentMessages(conv?.messages || []);
      if (conv && conv.unreadCount > 0) {
        markConversationAsRead(selectedUser.id);
        loadAllConversations(); // Refresh list
      }
    }
  }, [selectedUser]);

  const loadAllConversations = () => {
    setConversations(getAllConversations());
  };

  const handleSelectConversation = (userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
      setSelectedUser(user);
    }
  };

  const handleBackToList = () => {
    setSelectedUser(null);
    setShowTextInput(false);
    setTextMessage('');
    loadAllConversations(); // Refresh the list
  };

  const handleSendTextMessage = () => {
    if (!textMessage.trim() || !selectedUser) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      type: 'text',
      content: textMessage.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      sender: 'me',
      isRead: false,
    };

    addMessage(selectedUser.id, newMessage, selectedUser);
    setCurrentMessages(prev => [...prev, newMessage]);
    setTextMessage('');
    setShowEmojiPicker(false);
    loadAllConversations();
    toast.success('Message sent');
    
    // Create notification for sent message
    addNotification({
      type: 'new_message',
      title: 'Message Sent',
      message: `You sent a message to ${selectedUser.name}`,
      metadata: {
        userId: selectedUser.id,
        userName: selectedUser.name,
        userAvatar: selectedUser.avatar,
      },
    });
  };

  const handleEmojiClick = (emoji: string) => {
    setTextMessage(prev => prev + emoji);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedUser) return;

    // In a real app, you'd upload this to a server
    // For now, we'll create a mock image message
    const imageUrl = URL.createObjectURL(file);
    
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      type: 'image',
      content: imageUrl,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      sender: 'me',
      isRead: false,
    };

    addMessage(selectedUser.id, newMessage, selectedUser);
    setCurrentMessages(prev => [...prev, newMessage]);
    loadAllConversations();
    toast.success('Image sent');
    
    // Create notification for sent image
    addNotification({
      type: 'new_message',
      title: 'Image Sent',
      message: `You sent an image to ${selectedUser.name}`,
      metadata: {
        userId: selectedUser.id,
        userName: selectedUser.name,
        userAvatar: selectedUser.avatar,
      },
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedUser) return;

    // In a real app, you'd upload this to a server
    // For now, we'll create a mock file message
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      type: 'file',
      content: file.name,
      fileSize: `${(file.size / 1024).toFixed(1)} KB`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      sender: 'me',
      isRead: false,
    };

    addMessage(selectedUser.id, newMessage, selectedUser);
    setCurrentMessages(prev => [...prev, newMessage]);
    loadAllConversations();
    toast.success('File sent');
    
    // Create notification for sent file
    addNotification({
      type: 'new_message',
      title: 'File Sent',
      message: `You sent ${file.name} to ${selectedUser.name}`,
      metadata: {
        userId: selectedUser.id,
        userName: selectedUser.name,
        userAvatar: selectedUser.avatar,
      },
    });
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    const interval = setInterval(() => {
      setRecordingDuration(prev => prev + 1);
    }, 1000);
    (window as any).recordingInterval = interval;
  };

  const handleStopRecording = () => {
    if (!selectedUser) return;
    
    setIsRecording(false);
    clearInterval((window as any).recordingInterval);
    
    const duration = formatRecordingTime(recordingDuration);
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      type: 'voice',
      content: `voice-${Date.now()}`,
      duration,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      sender: 'me',
      isRead: false,
    };

    addMessage(selectedUser.id, newMessage, selectedUser);
    setCurrentMessages(prev => [...prev, newMessage]);
    loadAllConversations();
    toast.success('Voice message sent');
    
    // Create notification for sent voice message
    addNotification({
      type: 'new_message',
      title: 'Voice Message Sent',
      message: `You sent a voice message to ${selectedUser.name}`,
      metadata: {
        userId: selectedUser.id,
        userName: selectedUser.name,
        userAvatar: selectedUser.avatar,
      },
    });
  };

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  // If viewing a conversation
  if (selectedUser) {
    return (
      <div className="h-full flex flex-col bg-black">
        {/* Chat Header */}
        <div className="sticky top-0 backdrop-blur-xl bg-black/80 border-b border-white/10 z-20 px-5 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleBackToList}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-7 h-7 text-white" />
              </button>
              
              <div className="flex items-center gap-2.5">
                <div className="w-[55px] h-[55px] rounded-full border-2 border-white/20 overflow-hidden">
                  <img
                    src={selectedUser.avatar}
                    alt={selectedUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-[16px] text-white">
                    {selectedUser.name}
                  </p>
                  <p className="font-semibold text-[14px] text-[#22c55e]">
                    Online
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setBlockReportModalOpen(true)}
              className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-full size-[45px] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <MoreVertical className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
          {/* Date separator */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/20" />
            <span className="font-medium text-[12px] text-white/60 tracking-[-0.24px]">
              Today
            </span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/20" />
          </div>

          {currentMessages.map((message) => {
            if (message.type === 'voice') {
              return (
                <VoiceMessageBubble
                  key={message.id}
                  duration={message.duration || '00:00'}
                  timestamp={message.timestamp}
                  sender={message.sender}
                  senderName={selectedUser.name}
                  isRead={message.isRead}
                />
              );
            } else if (message.type === 'text') {
              return (
                <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'} mb-4`}>
                  <div className="max-w-[85%]">
                    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-xl px-4 py-2.5">
                      <p className="font-medium text-[14px] text-white tracking-[-0.42px]">
                        {message.content}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 mt-1 ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[12px] text-white/60 tracking-[-0.36px]">
                        {message.timestamp} • {message.sender === 'me' ? 'You' : selectedUser.name}
                      </span>
                      {message.sender === 'me' && message.isRead && (
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                          <path d="M5.54167 9.5L8.625 12.5833L13.4583 6.41667" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10.2917 9.5L13.375 12.5833" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            } else if (message.type === 'image') {
              return (
                <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'} mb-4`}>
                  <div className="max-w-[85%]">
                    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-xl px-4 py-2.5">
                      <img
                        src={message.content}
                        alt="Uploaded Image"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 mt-1 ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[12px] text-white/60 tracking-[-0.36px]">
                        {message.timestamp} • {message.sender === 'me' ? 'You' : selectedUser.name}
                      </span>
                      {message.sender === 'me' && message.isRead && (
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                          <path d="M5.54167 9.5L8.625 12.5833L13.4583 6.41667" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10.2917 9.5L13.375 12.5833" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            } else if (message.type === 'file') {
              return (
                <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'} mb-4`}>
                  <div className="max-w-[85%]">
                    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-xl px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Paperclip className="w-5 h-5 text-white" />
                        <p className="font-medium text-[14px] text-white tracking-[-0.42px]">
                          {message.content}
                        </p>
                        <span className="text-[12px] text-white/60 tracking-[-0.36px]">
                          ({message.fileSize})
                        </span>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 mt-1 ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[12px] text-white/60 tracking-[-0.36px]">
                        {message.timestamp} • {message.sender === 'me' ? 'You' : selectedUser.name}
                      </span>
                      {message.sender === 'me' && message.isRead && (
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                          <path d="M5.54167 9.5L8.625 12.5833L13.4583 6.41667" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10.2917 9.5L13.375 12.5833" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Input Area */}
        <div className="sticky bottom-0 bg-black border-t border-white/10 px-5 py-4">
          {isRecording ? (
            // Recording UI
            <div className="flex items-center gap-3">
              <div className="flex-1 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-full px-6 py-3 flex items-center justify-center gap-3">
                <div className="size-3 rounded-full bg-red-500 animate-pulse" />
                <span className="font-medium text-white text-lg">
                  {formatRecordingTime(recordingDuration)}
                </span>
              </div>
              <button
                onClick={handleStopRecording}
                className="size-[50px] bg-gradient-to-r from-[#C391F3] to-[#277FA7] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
              >
                <div className="size-5 bg-white rounded-sm" />
              </button>
            </div>
          ) : showTextInput ? (
            // Text input UI
            <div>
              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div className="mb-3 backdrop-blur-xl bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-2xl p-4">
                  <h4 className="text-white text-sm font-semibold mb-3">Quick Emojis</h4>
                  <div className="grid grid-cols-10 gap-2">
                    {quickEmojis.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => handleEmojiClick(emoji)}
                        className="text-2xl hover:scale-125 transition-transform"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <div className="flex-1 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-full px-5 py-3 flex items-center gap-2">
                  <button 
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <Smile className="w-6 h-6 text-white" />
                  </button>
                  <input
                    type="text"
                    value={textMessage}
                    onChange={(e) => setTextMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendTextMessage()}
                    placeholder="Message"
                    className="flex-1 bg-transparent border-none outline-none text-white text-[16px] placeholder:text-white/60"
                  />
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <label htmlFor="file-upload" className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <Paperclip className="w-5 h-5 text-white" />
                  </label>
                  <input
                    type="file"
                    id="image-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="image-upload" className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <ImageIcon className="w-5 h-5 text-white" />
                  </label>
                </div>
                {textMessage.trim() ? (
                  <button 
                    onClick={handleSendTextMessage}
                    className="size-[50px] bg-gradient-to-r from-[#C391F3] to-[#277FA7] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M22 2L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                ) : (
                  <button
                    onClick={() => setShowTextInput(false)}
                    className="size-[50px] bg-gradient-to-r from-[#C391F3] to-[#277FA7] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <Mic className="w-6 h-6 text-white" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            // Default UI - voice is primary
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowTextInput(true)}
                className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
              >
                <Smile className="w-6 h-6 text-white" />
                <span className="text-[16px] text-white/60">
                  Message
                </span>
              </button>
              
              <div className="flex-1" />
              
              <input
                type="file"
                id="file-upload-default"
                className="hidden"
                onChange={handleFileUpload}
              />
              <label htmlFor="file-upload-default" className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <Paperclip className="w-5 h-5 text-white" />
              </label>
              <input
                type="file"
                id="image-upload-default"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
              <label htmlFor="image-upload-default" className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <ImageIcon className="w-5 h-5 text-white" />
              </label>
              
              <button
                onMouseDown={handleStartRecording}
                className="size-[50px] bg-gradient-to-r from-[#C391F3] to-[#277FA7] rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Mic className="w-6 h-6 text-white" />
              </button>
            </div>
          )}
        </div>

        {/* Block/Report Modal */}
        {blockReportModalOpen && selectedUser && (
          <BlockReportModal
            userId={selectedUser.id}
            userName={selectedUser.name}
            onClose={() => setBlockReportModalOpen(false)}
            onBlock={() => {
              handleBackToList();
              loadAllConversations();
            }}
          />
        )}
      </div>
    );
  }

  // Conversations list view
  if (conversations.length > 0) {
    // Filter out blocked users from conversations
    const visibleConversations = conversations.filter(conv => {
      const user = MOCK_USERS.find(u => u.id === conv.userId);
      return user && !isUserBlocked(user.id);
    });

    if (visibleConversations.length === 0) {
      // All conversations are from blocked users
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Messages</h2>
            <p className="text-white/60">
              Voice memos are the heart of connection
            </p>
          </div>

          {/* Empty state */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-4">
              <Mic className="w-10 h-10 text-purple-300" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No conversations yet
            </h3>
            <p className="text-white/60 text-sm max-w-sm mx-auto mb-4">
              Start a conversation by visiting someone's profile. Share your voice and create authentic connections.
            </p>
            <div className="flex items-center justify-center gap-2 text-purple-400 text-sm">
              <Mic className="w-4 h-4" />
              <span>Voice messages are the primary way to connect</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Messages</h2>
          <p className="text-white/60">
            {visibleConversations.length} active {visibleConversations.length === 1 ? 'conversation' : 'conversations'}
          </p>
        </div>

        {/* Conversations List */}
        <div className="space-y-3">
          {visibleConversations.map((conv) => {
            const user = MOCK_USERS.find(u => u.id === conv.userId);
            if (!user) return null;

            return (
              <button
                key={conv.userId}
                onClick={() => handleSelectConversation(conv.userId)}
                className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl p-4 transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  {/* Avatar with unread indicator */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {conv.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 size-5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                        {conv.unreadCount}
                      </div>
                    )}
                  </div>

                  {/* Message preview */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-white truncate">
                        {user.name}
                      </h3>
                      <span className="text-xs text-white/50 flex-shrink-0 ml-2">
                        {formatTimestamp(conv.timestamp)}
                      </span>
                    </div>
                    <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-white font-medium' : 'text-white/60'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Empty state - no conversations yet
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Messages</h2>
        <p className="text-white/60">
          Voice memos are the heart of connection
        </p>
      </div>

      {/* Empty state */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-4">
          <Mic className="w-10 h-10 text-purple-300" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No conversations yet
        </h3>
        <p className="text-white/60 text-sm max-w-sm mx-auto mb-4">
          Start a conversation by visiting someone's profile. Share your voice and create authentic connections.
        </p>
        <div className="flex items-center justify-center gap-2 text-purple-400 text-sm">
          <Mic className="w-4 h-4" />
          <span>Voice messages are the primary way to connect</span>
        </div>
      </div>
    </div>
  );
}