import '@testing-library/jest-dom'

// 全局 Mock Clerk Auth 状态
vi.mock('@clerk/nextjs', () => {
  const UserButton = ({ children }: { children: React.ReactNode }) => children
  UserButton.MenuItems = ({ children }: { children: React.ReactNode }) => children
  UserButton.Link = ({ children }: { children: React.ReactNode }) => children

  return {
    useAuth: vi.fn().mockReturnValue({
      userId: 'test-user-id',
      sessionId: 'test-session-id',
      orgId: null,
      orgRole: null,
      orgSlug: null,
      getToken: vi.fn().mockResolvedValue('test-token'),
      isLoaded: true,
      isSignedIn: true,
    }),
    useUser: vi.fn().mockReturnValue({
      user: {
        id: 'test-user-id',
        firstName: 'Test',
        lastName: 'User',
        emailAddresses: [{ emailAddress: 'test@example.com' }],
      },
      isLoaded: true,
      isSignedIn: true,
    }),
    ClerkProvider: ({ children }: { children: React.ReactNode }) => children,
    SignedIn: ({ children }: { children: React.ReactNode }) => children,
    SignedOut: ({ children }: { children: React.ReactNode }) => children,
    SignInButton: ({ children }: { children: React.ReactNode }) => children,
    UserButton,
  }
})
