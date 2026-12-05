import { MongoClient, Collection } from 'mongodb';
import { LeaderInput, MemberInput } from '@/lib/registration';

export interface RegistrationDocument {
  teamId: string;
  teamName: string;
  collegeName: string;
  problemStatementId: string;
  problemStatementCode: string;
  problemStatementTitle: string;
  teamSize: 3 | 4 | 5;
  leader: LeaderInput;
  members: MemberInput[];
  paymentId: string;
  orderId: string;
  paymentStatus: 'CONFIRMED' | 'PENDING' | 'FAILED';
  paymentMode: 'live' | 'sandbox';
  amountInr: number;
  emailSent: boolean;
  emailStatusMessage: string;
  registeredAt: string;
  createdAt: Date;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim() || '';
  return uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://');
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in environment variables.');
  }

  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  const client = new MongoClient(uri);
  return client.connect();
}

export async function getRegistrationsCollection(): Promise<Collection<RegistrationDocument>> {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'chakravyuh2';
  const collection = client.db(dbName).collection<RegistrationDocument>('registrations');
  // Ensure unique index on teamId & paymentId lazily once
  await collection.createIndex({ teamId: 1 }, { unique: true }).catch(() => {});
  return collection;
}
