// Connection Request management - tracks pending, accepted, and rejected requests
// In a real app, this would be stored in a database

const REQUESTS_KEY = 'connection_requests';

export type ConnectionRequest = {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  message?: string; // Optional message with the request
  createdAt: Date;
  respondedAt?: Date;
};

// Get all connection requests for the current user (both sent and received)
export function getConnectionRequests(): ConnectionRequest[] {
  const stored = localStorage.getItem(REQUESTS_KEY);
  if (!stored) {
    // Initialize with some mock pending requests
    const mockRequests: ConnectionRequest[] = [
      {
        id: 'req-1',
        fromUserId: 'user-3',
        toUserId: 'current-user',
        status: 'pending',
        message: 'Hey! We share a lot of the same struggles. Would love to connect and support each other.',
        createdAt: new Date('2026-01-14'),
      },
      {
        id: 'req-2',
        fromUserId: 'user-5',
        toUserId: 'current-user',
        status: 'pending',
        message: 'I noticed we both love hiking and photography. Let\'s chat!',
        createdAt: new Date('2026-01-13'),
      },
      // Some already accepted (now connections)
      {
        id: 'req-3',
        fromUserId: 'user-1',
        toUserId: 'current-user',
        status: 'accepted',
        message: 'Your profile resonated with me. I think we could help each other.',
        createdAt: new Date('2026-01-10'),
        respondedAt: new Date('2026-01-10'),
      },
      {
        id: 'req-4',
        fromUserId: 'user-2',
        toUserId: 'current-user',
        status: 'accepted',
        createdAt: new Date('2026-01-12'),
        respondedAt: new Date('2026-01-12'),
      },
      {
        id: 'req-5',
        fromUserId: 'user-4',
        toUserId: 'current-user',
        status: 'accepted',
        message: 'Let\'s support each other on this journey.',
        createdAt: new Date('2026-01-08'),
        respondedAt: new Date('2026-01-08'),
      },
    ];
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(mockRequests));
    return mockRequests;
  }
  
  const requests = JSON.parse(stored);
  // Convert date strings back to Date objects
  return requests.map((req: any) => ({
    ...req,
    createdAt: new Date(req.createdAt),
    respondedAt: req.respondedAt ? new Date(req.respondedAt) : undefined,
  }));
}

// Get pending requests received by current user
export function getPendingReceivedRequests(): ConnectionRequest[] {
  const requests = getConnectionRequests();
  return requests.filter(req => req.toUserId === 'current-user' && req.status === 'pending');
}

// Get pending requests sent by current user
export function getPendingSentRequests(): ConnectionRequest[] {
  const requests = getConnectionRequests();
  return requests.filter(req => req.fromUserId === 'current-user' && req.status === 'pending');
}

// Send a connection request
export function sendConnectionRequest(toUserId: string, message?: string): ConnectionRequest {
  const requests = getConnectionRequests();
  
  // Check if request already exists
  const existing = requests.find(
    req => req.fromUserId === 'current-user' && req.toUserId === toUserId && req.status === 'pending'
  );
  if (existing) {
    return existing;
  }
  
  const newRequest: ConnectionRequest = {
    id: `req-${Date.now()}`,
    fromUserId: 'current-user',
    toUserId,
    status: 'pending',
    message,
    createdAt: new Date(),
  };
  
  requests.push(newRequest);
  localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  
  return newRequest;
}

// Accept a connection request
export function acceptConnectionRequest(requestId: string): void {
  const requests = getConnectionRequests();
  const request = requests.find(req => req.id === requestId);
  
  if (request && request.status === 'pending') {
    request.status = 'accepted';
    request.respondedAt = new Date();
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  }
}

// Reject a connection request
export function rejectConnectionRequest(requestId: string): void {
  const requests = getConnectionRequests();
  const request = requests.find(req => req.id === requestId);
  
  if (request && request.status === 'pending') {
    request.status = 'rejected';
    request.respondedAt = new Date();
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  }
}

// Cancel a sent request
export function cancelConnectionRequest(requestId: string): void {
  const requests = getConnectionRequests();
  const filtered = requests.filter(req => req.id !== requestId);
  localStorage.setItem(REQUESTS_KEY, JSON.stringify(filtered));
}

// Check connection status with a user
export function getConnectionStatus(userId: string): 'none' | 'pending-sent' | 'pending-received' | 'connected' {
  const requests = getConnectionRequests();
  
  // Check if we sent them a pending request
  const sentRequest = requests.find(
    req => req.fromUserId === 'current-user' && req.toUserId === userId && req.status === 'pending'
  );
  if (sentRequest) return 'pending-sent';
  
  // Check if they sent us a pending request
  const receivedRequest = requests.find(
    req => req.fromUserId === userId && req.toUserId === 'current-user' && req.status === 'pending'
  );
  if (receivedRequest) return 'pending-received';
  
  // Check if connected
  const accepted = requests.find(
    req => ((req.fromUserId === 'current-user' && req.toUserId === userId) ||
            (req.fromUserId === userId && req.toUserId === 'current-user')) &&
           req.status === 'accepted'
  );
  if (accepted) return 'connected';
  
  return 'none';
}

// Get the pending request between current user and another user
export function getPendingRequest(userId: string): ConnectionRequest | undefined {
  const requests = getConnectionRequests();
  return requests.find(
    req => ((req.fromUserId === 'current-user' && req.toUserId === userId) ||
            (req.fromUserId === userId && req.toUserId === 'current-user')) &&
           req.status === 'pending'
  );
}
