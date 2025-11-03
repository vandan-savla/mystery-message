import { resend } from '@/lib/nodemailer';
import VerificationEmail from '@/components/EmailTemplate';
import { ApiResponse } from '@/types/apiResponse';
import * as React from "react";
import { render } from "@react-email/render";
import { transporter } from '@/lib/nodemailer';



export async function sendVerificationEmail(email: string, username: string, verification_code: string): Promise<ApiResponse> {
    const jsx_to_html = render(<VerificationEmail username={username} verification_code={verification_code} />);
    try {


        await transporter.sendMail({
            from: 'Mystery Message <onboarding@mystery-message.com>',
            to: email,
            subject: 'Mystery Message | Verify Your Email Address',
            html: `${(await jsx_to_html).toString()}`,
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