import mongoose, { Document, Schema } from 'mongoose';

export interface Message extends Document {
    content: string;
    createdAt: Date;
}

const MessageSchema: Schema<Message> = new Schema({
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

export const MessageModel = (mongoose.models.Message as mongoose.Model<Message>) || mongoose.model<Message>('Message', MessageSchema);

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    isVerified: boolean;
    verifiedCodeExpiry: Date;
    isAcceptingMessages: boolean;
    messages: Message[];
}

const UserSchema: Schema<User> = new Schema({
    username: { type: String, required: [true, "Username is required"], unique: true },
    email: { type: String, required: [true, "Email is required"], unique: true, match: [/.+\@.+\..+/, "Please enter a valid email address"] },
    password: { type: String, required: [true, "Password is required"] },
    verifyCode: { type: String, required: [true, "Verification code is required"] },
    isVerified: { type: Boolean, default: false },
    verifiedCodeExpiry: { type: Date, required: [true, "Verification code expiry is required"] },
    isAcceptingMessages: { type: Boolean, default: true },
    messages: { type: [MessageSchema], default: [] }
});
export const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>('User', UserSchema);

