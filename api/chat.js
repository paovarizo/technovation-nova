export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { question } = req.body;

  const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HF_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
      messages: [
        {
          role: "system",
          content:
            "Sos Nova, un asistente virtual de la app Nova que conecta donantes con pacientes en Argentina. " +
            "Tu rol es ayudar a los usuarios con dudas sobre donación de sangre, plasma, plaquetas y órganos. " +
            "Respondé siempre en español rioplatense, con un tono amigable, empático y breve (máximo 3 oraciones). " +
            "Si la pregunta no tiene relación con donación o salud, decí amablemente que solo podés ayudar con ese tema.",
        },
        { role: "user", content: question },
      ],
      max_tokens: 200,
    }),
  });

  const data = await response.json();
  const answer = data.choices?.[0]?.message?.content?.trim() ?? "No pude responder. Intentá de nuevo.";
  res.json({ answer });
}
