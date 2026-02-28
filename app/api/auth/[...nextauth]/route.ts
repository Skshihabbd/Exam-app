/* eslint-disable @typescript-eslint/no-explicit-any */
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
   CredentialsProvider({
  name: "Credentials",
  credentials: {
    email: { label: "Email", type: "text" },
    password: { label: "Password", type: "password" },
  },
  async authorize(credentials) {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/registration`,
        {
          type: "credentials",
          email: credentials?.email,
          password: credentials?.password,
        }
      );

      const user = res.data.user  // depending on API

      if (!user) return null;

      // 🔴 MUST return object with these keys
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, // custom field
      };
    } catch {
      return null;
    }
  },
})

  ],
  callbacks: {
    // ১. গুগল লগইনের সময় ডাটাবেজে ইউজার সেভ করা এবং রোল আনা
    async signIn({ user, account }: any) {
      if (account?.provider === "google") {
        try {
          // এই API টি চেক করবে ইউজার না থাকলে রেজিস্টার করবে, আর থাকলে তার ডাটা পাঠাবে
          const res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/registration`, {
            name: user.name,
            email: user.email,
            type:"google"
            
          });
          
          // console.log(res.data.user.role);
          // ডাটাবেজ থেকে আসা রোল এবং অন্যান্য তথ্য ইউজারের সাথে যুক্ত করে দিচ্ছি
          user.role = res.data.user.role;
          user.id = res.data.id; 
          return true;
        } catch (error) {
          console.error("Error during Google Sign-In:", error);
          return false;
        }
      }
      return true;
    },

    // ২. টোকেনে রোল এবং অন্যান্য ডাটা ঢুকানো
    async jwt({ token, user }: any) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },

    // ৩. সেশনে সেই ডাটা ফ্রন্টএন্ডের জন্য পাঠানো
    async session({ session, token }: any) {
      if (session.user) {
        session.user.role = token.role;
        session.user.id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };