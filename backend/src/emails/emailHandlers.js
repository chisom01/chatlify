import {resendClient, sender} from '../lib/resend.js'
import { createWelcomeEmailTemplate } from '../emails/emailTemplates.js'


export const sendWelcomeEmail = async(email,name,clientURL) => {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        throw new Error("Invalid email address");
    }
    
    // Validate required parameters
    if (!name || typeof name !== 'string') {
        throw new Error("Invalid name parameter");
    }
    
    if (!clientURL || typeof clientURL !== 'string') {
        throw new Error("Invalid clientURL parameter");
    }
    
    
    const {data,error} = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject: "Welcome to Chatify!",
        html: createWelcomeEmailTemplate(name, clientURL),
    });

    if(error) {
        console.error("Error sending welcome email:", error);
        throw new Error("Failed to send welcome email");
    }

    console.log("Welcome Email sent successfully", { emailId: data?.id });
    
}