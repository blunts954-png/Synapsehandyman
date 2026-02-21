import { NextResponse } from "next/server";
// import { createClient } from "@supabase/supabase-js";

// Ensure you set these in your .env.local file:
// SUPABASE_URL=...
// SUPABASE_SERVICE_ROLE_KEY=...
// RESEND_API_KEY=...
// TWILIO_SID=...
// TWILIO_AUTH_TOKEN=...
// TWILIO_PHONE_NUMBER=...
// OWNER_EMAIL=...

// const supabaseUrl = process.env.SUPABASE_URL || "";
// const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
// const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        // Required fields
        const name = formData.get("name") as string;
        const mobile = formData.get("mobile") as string;
        const zip = formData.get("zip") as string;
        const serviceType = formData.get("serviceType") as string;
        const description = formData.get("description") as string;

        // Optional fields (ContactForm)
        const email = formData.get("email") as string | null;
        const address = formData.get("address") as string | null;
        const preferredDate = formData.get("preferredDate") as string | null;

        // Metadata
        const utms = formData.get("utms") as string;
        // Validation
        if (!name || !mobile || !zip) {
            return NextResponse.json({ error: "Name, phone, and ZIP are required." }, { status: 400 });
        }

        if (!serviceType) {
            return NextResponse.json({ error: "Please select a service type." }, { status: 400 });
        }

        if (!description || description.length < 15) {
            return NextResponse.json(
                { error: "Please describe the job in at least 15 characters." },
                { status: 400 }
            );
        }

        // Handle File Uploads (mock — wire up Supabase Storage when ready)
        const photoUrls: string[] = [];
        /*
        const photos = formData.getAll("photos") as File[];
        for (const photo of photos) {
            if (photo.size > 0 && photo.name) {
                const fileExt = photo.name.split('.').pop();
                const fileName = `${Date.now()}_${Math.random()}.${fileExt}`;
                const { data, error } = await supabase.storage
                    .from('lead_photos')
                    .upload(`public/${fileName}`, photo);

                if (data) {
                    const { data: { publicUrl } } = supabase.storage
                        .from('lead_photos')
                        .getPublicUrl(data.path);
                    photoUrls.push(publicUrl);
                }
            }
        }
        */

        // Lead payload
        const leadData = {
            name,
            mobile,
            zip,
            service_type: serviceType,
            description,
            email: email || null,
            address: address || null,
            preferred_date: preferredDate || null,
            source: "Website",
            utms,
            photo_urls: photoUrls,
            created_at: new Date().toISOString(),
        };

        /*
        // Insert into Supabase
        const { error: dbError } = await supabase.from('leads').insert([leadData]);
        if (dbError) throw new Error("Failed to save lead.");
        */

        /*
        // Email notification via Resend
        await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: 'leads@synapsehandyman.com',
                to: process.env.OWNER_EMAIL,
                subject: `New Lead: ${serviceType} — ${name} (${zip})`,
                html: `
                    <h2>New Service Request</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Phone:</strong> ${mobile}</p>
                    <p><strong>Email:</strong> ${email || 'Not provided'}</p>
                    <p><strong>Address:</strong> ${address || 'Not provided'}</p>
                    <p><strong>ZIP:</strong> ${zip}</p>
                    <p><strong>Service Type:</strong> ${serviceType}</p>
                    <p><strong>Preferred Date:</strong> ${preferredDate || 'Flexible'}</p>
                    <p><strong>Description:</strong> ${description}</p>
                    <p><strong>UTMs:</strong> ${utms}</p>
                    <p><strong>Photos:</strong> ${photoUrls.join(', ') || 'None'}</p>
                `,
            }),
        });
        */

        /*
        // Confirmation SMS to customer via Twilio
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_SID}/Messages.json`;
        await fetch(twilioUrl, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + btoa(`${process.env.TWILIO_SID}:${process.env.TWILIO_AUTH_TOKEN}`),
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                To: mobile,
                From: process.env.TWILIO_PHONE_NUMBER || "",
                Body: `Hi ${name}! Thanks for reaching out to Synapse Handyman. We received your request and will text or call you back within 2 hours (Mon–Sat, 7am–6pm). Have photos? Reply to this text! — Synapse Handyman (661) 555-0100`,
            }).toString(),
        });
        */

        console.log("Lead received:", leadData);

        return NextResponse.json({ success: true });
    } catch (error: unknown) {
        console.error("Lead processing error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
