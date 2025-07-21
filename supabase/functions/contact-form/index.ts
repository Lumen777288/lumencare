import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactFormRequest {
  name: string;
  email: string;
  phone?: string;
  enquiryType?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { name, email, phone, enquiryType, message }: ContactFormRequest = await req.json();

    console.log("Processing contact form submission:", { name, email, enquiryType });

    // Save to database
    const { data, error: dbError } = await supabase
      .from('contacts')
      .insert({
        name,
        email,
        phone,
        enquiry_type: enquiryType,
        message,
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error(`Database error: ${dbError.message}`);
    }

    console.log("Contact saved to database:", data);

    // Determine email destination based on enquiry type
    let adminEmail = "info@lumencare.co.uk"; // default
    let departmentName = "General Enquiries";
    
    if (enquiryType === "recruitment") {
      adminEmail = "staffing@lumencare.co.uk";
      departmentName = "Recruitment Team";
    } else if (enquiryType === "supported-living") {
      adminEmail = "info@lumencare.co.uk";
      departmentName = "Supported Living Team";
    }

    // Send notification email to appropriate department
    const adminEmailResponse = await resend.emails.send({
      from: "Lumen Care Contact Form <onboarding@resend.dev>",
      to: [adminEmail],
      subject: `New Contact Form Submission - ${enquiryType || 'General Enquiry'}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Enquiry Type:</strong> ${enquiryType || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${message}</p>
        <hr>
        <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
      `,
    });

    console.log("Admin notification sent:", adminEmailResponse);

    // Send confirmation email to user
    const userEmailResponse = await resend.emails.send({
      from: "Lumen Care <onboarding@resend.dev>",
      to: [email],
      subject: "Thank you for contacting Lumen Care",
      html: `
        <h1>Thank you for contacting us, ${name}!</h1>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <p><strong>Your enquiry details:</strong></p>
        <ul>
          <li><strong>Type:</strong> ${enquiryType || 'General Enquiry'}</li>
          <li><strong>Message:</strong> ${message}</li>
        </ul>
        <p>If you need immediate assistance, please call us at: <strong>020 3004 4719</strong></p>
        <br>
        <p>Best regards,<br>The Lumen Care Team</p>
      `,
    });

    console.log("User confirmation sent:", userEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Contact form submitted successfully",
        id: data.id 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in contact-form function:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || "An unexpected error occurred" 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);