import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.BETTER_AUTH_URL,
    plugins: [inferAdditionalFields({
      user: {
        role: {
          type: "string",
          defaultValue: "customer",
          input: true,
        },
        businessName: {
          type: "string",
          required: false,
          input: true,
        },
        vendorTier: {
          type: "string",
          defaultValue: "free",
          input: false,
        },
      }
  }), jwtClient()],
})

export const { signIn, signUp, useSession, signOut, updateUser, } = authClient