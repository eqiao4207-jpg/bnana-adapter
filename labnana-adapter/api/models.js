export default async function handler(req, res) {

  res.status(200).json({
    object: "list",
    data: [
      {
        id: "gpt-image-2",
        object: "model",
        owned_by: "openai"
      },
      {
        id: "gemini-3-pro-image-preview",
        object: "model",
        owned_by: "google"
      },
      {
        id: "gemini-3.1-flash-image-preview",
        object: "model",
        owned_by: "google"
      }
    ]
  })

}