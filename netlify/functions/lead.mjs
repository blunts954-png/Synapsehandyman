// Netlify Function for lead submission
export default async (request, context) => {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
        return new Response(null, {
            status: 204,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type",
            },
        });
    }

    if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed" }), {
            status: 405,
            headers: { 
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
            },
        });
    }

    try {
        const formData = await request.formData();

        // Required fields
        const name = formData.get("name");
        const mobile = formData.get("mobile");
        const zip = formData.get("zip");
        const serviceType = formData.get("serviceType");
        const description = formData.get("description");

        // Optional fields
        const email = formData.get("email");
        const address = formData.get("address");
        const preferredDate = formData.get("preferredDate");
        const utms = formData.get("utms");

        // Validation
        if (!name || !mobile || !zip) {
            return new Response(
                JSON.stringify({ error: "Name, phone, and ZIP are required." }),
                {
                    status: 400,
                    headers: { 
                        "Content-Type": "application/json",
                        "Access-Control-Allow-Origin": "*",
                    },
                }
            );
        }

        if (!serviceType) {
            return new Response(
                JSON.stringify({ error: "Please select a service type." }),
                {
                    status: 400,
                    headers: { 
                        "Content-Type": "application/json",
                        "Access-Control-Allow-Origin": "*",
                    },
                }
            );
        }

        if (!description || description.length < 10) {
            return new Response(
                JSON.stringify({ error: "Please describe the job in at least 10 characters." }),
                {
                    status: 400,
                    headers: { 
                        "Content-Type": "application/json",
                        "Access-Control-Allow-Origin": "*",
                    },
                }
            );
        }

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
            utms: utms || "",
            created_at: new Date().toISOString(),
        };

        // Log to Netlify Function logs (visible in Netlify dashboard)
        console.log("Lead received:", leadData);

        // TODO: Add your integrations here:
        // - Save to Supabase
        // - Send email via Resend
        // - Send SMS via Twilio

        return new Response(
            JSON.stringify({ success: true }),
            {
                status: 200,
                headers: { 
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                },
            }
        );
    } catch (error) {
        console.error("Lead processing error:", error);
        return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            {
                status: 500,
                headers: { 
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                },
            }
        );
    }
};
