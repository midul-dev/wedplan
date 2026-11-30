import { betterAuth } from "better-auth";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.DB_URI as string);
const db = client.db("wedplan");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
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
    },
  },
  plugins: [
        jwt(), 
    ],
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await db
            .collection("user")
            .findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBlocked) throw new Error("Account blocked");
        },
      },
    },
  },
});
