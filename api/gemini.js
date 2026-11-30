
export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

  const apiKey = process.env.GEMINI_API_KEY;

console.log("GEMINI_API_KEY status:", {
    exists: !!apiKey,
    length: apiKey?.length || 0
});

    if (!apiKey) {
        return res.status(500).json({
            error: "Chưa cấu hình GEMINI_API_KEY trên Vercel"
        });
    }

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        return res.status(response.status).json(data);

    } catch (error) {
        return res.status(500).json({
            error: "Không thể kết nối Gemini",
            detail: error.message
        });
    }
}
