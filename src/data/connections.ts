// Connection management - tracks which users have connected with each other
// In a real app, this would be stored in a database

const CONNECTIONS_KEY = 'user_connections';

export type Connection = {
  userId: string;
  connectedAt: Date;
};

// Get all connections for the current user
export function getUserConnections(): Connection[] {
  const stored = localStorage.getItem(CONNECTIONS_KEY);
  if (!stored) {
    // Initialize with some mock connections
    const mockConnections: Connection[] = [
      { userId: 'user-1', connectedAt: new Date('2026-01-10') },
      { userId: 'user-2', connectedAt: new Date('2026-01-12') },
      { userId: 'user-4', connectedAt: new Date('2026-01-08') },
    ];
    localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(mockConnections));
    return mockConnections;
  }
  
  const connections = JSON.parse(stored);
  // Convert date strings back to Date objects
  return connections.map((conn: any) => ({
    ...conn,
    connectedAt: new Date(conn.connectedAt),
  }));
}

// Add a new connection
export function addConnection(userId: string): void {
  const connections = getUserConnections();
  
  // Check if already connected
  if (connections.some(conn => conn.userId === userId)) {
    return;
  }
  
  connections.push({
    userId,
    connectedAt: new Date(),
  });
  
  localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(connections));
}

// Remove a connection
export function removeConnection(userId: string): void {
  const connections = getUserConnections();
  const filtered = connections.filter(conn => conn.userId !== userId);
  localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(filtered));
}

// Check if connected with a user
export function isConnected(userId: string): boolean {
  const connections = getUserConnections();
  return connections.some(conn => conn.userId === userId);
}
