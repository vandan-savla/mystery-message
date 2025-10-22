import { resend } from '@/lib/resend';
import VerificationEmail from '@/components/EmailTemplate';
import { ApiResponse } from '@/types/apiResponse';

export async function sendVerificationEmail(email: string, username: string, verification_code: string): Promise<ApiResponse> {
    try {
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Mystery Message | Verify Your Email Address',
            react: VerificationEmail({ username, verification_code }),
        });


        return {
            success: true,
            message: 'Verification Email sent successfully.'
        };
    } catch (error) {
        console.error('Error sending verification email:', error);
        return {
            success: false,
            message: 'Failed to send verification email.'
        };
    }
}