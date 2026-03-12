import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import { use } from "react";

const userList = [
    { name: "Niloy", password: "1234"},
    { name: "Apurbo", password: "2345"},
    { name: "Siam", password: "3456"},
    { name: "Utshab", password: "4567"},
]
export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
      //   sign in with {name} button
      name: "Credentials",

      // form inputs
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
        secretcode: { label: "Secret Code", type: "number", placeholder:"enter code" },
      },
      async authorize(credentials, req) {
        const { password, username, secretcode} = credentials;
        
        // find user
        const user = userList.find(u => u.name == username)

        // user ! => error
        if(!user) return null;

        // match password
        const ifPasswordok = user.password == password
        if(ifPasswordok) {
          return user
        }
        // my own login logic
        return null;
      },
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST }

