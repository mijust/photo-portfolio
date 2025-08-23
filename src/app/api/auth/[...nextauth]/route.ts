import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text", placeholder: "admin" },
        password: {  label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // For this demo, we'll use a hardcoded user.
        // In a real app, you'd look up the user in a database.
        if (credentials?.username === 'admin' && credentials?.password === 'password') {
          return { id: '1', name: 'Admin', email: 'admin@example.com' }
        }
        return null
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET || 'a-very-secret-secret',
  pages: {
    signIn: '/login',
  }
})

export { handler as GET, handler as POST }
