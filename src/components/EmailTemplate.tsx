import * as React from 'react';
import { Html, Button } from "@react-email/components";

interface VerificationEmailProps {
    username: string;
    verification_code: string;
}

export default function VerificationEmail({ username, verification_code }: VerificationEmailProps) {
    // const url = `https://${process.env.NEXT_PUBLIC_URL}/verify?code=${verification_code}`;
    return (
        <Html lang="en">
            <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: '1.6', color: '#333' }}>
                <h1 style={{ color: '#0070f3' }}>Welcome to Mystery Message, {username}!</h1>
                <p>Thank you for signing up. Please use the verification code below to verify your email address:</p>
                <h2 style={{ backgroundColor: '#f0f0f0', padding: '10px', display: 'inline-block' }}>{verification_code}</h2>
                URL: <p><a href={`${process.env.NEXT_PUBLIC_URL}/verify/${username}`} style={{ color: '#0070f3' }}>Verify Email</a></p>
                <br />
                <p>If you did not sign up for this account, please ignore this email.</p>
                <p>Best regards,<br />The Mystery Message Team</p>
            </div>
        </Html>
    );
}

