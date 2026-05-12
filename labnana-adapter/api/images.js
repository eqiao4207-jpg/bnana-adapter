export default async function handler(req, res) {

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', '*')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      error: "Method not allowed"
    })
  }

  try {

    const {
      prompt,
      model = "gpt-image-2"
    } = req.body

    let provider = "openai"

    if (model.includes("gemini")) {
      provider = "google"
    }

    // 请求 LabNana
    const upstream = await fetch(
      "https://api.labnana.com/openapi/v1/images/generation",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.LABNANA_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          provider,
          model,
          prompt
        })
      }
    )

    const data = await upstream.json()

    // 解析 base64
    const base64 =
      data?.candidates?.[0]
      ?.content?.parts?.[0]
      ?.inlineData?.data

    if (!base64) {

      return res.status(500).json({
        error: {
          message: "No image returned"
        }
      })
    }

    // 转 OpenAI 格式
    return res.status(200).json({
      created: Math.floor(Date.now() / 1000),
      data: [
        {
          b64_json: base64
        }
      ]
    })

  } catch (err) {

    return res.status(500).json({
      error: {
        message: err.message
      }
    })
  }
}