import mongoose from "mongoose";

export interface IUser {
    name: string;   
    email: string;
    password: string;
    role: "user" | "seller" | "admin";
    passwordResetToken?: string;      // Optional
    passwordResetExpires?: Date;      // Optional
}

const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "seller", "admin"], default: "user" },
    passwordResetToken: { type: String },
    passwordResetExpires: { type: Date },
}, {
    timestamps: true
});

const UserModel = mongoose.model<IUser>("User", userSchema);
export default UserModel;
