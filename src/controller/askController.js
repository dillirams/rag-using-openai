import OpenAI from "openai";


const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
export async function getRequest(req,res) {
    const {query}=req.body;
    console.log(query);

 const results = await client.vectorStores.search(
  "vs_69a5c03626188191ad93b354b5337094",
  {
    query: query
  }
);
 const context = results.data
      .map(r => r.content[0].text)
      .join("\n");
console.log(context);

  const response = await client.responses.create({
        model: "gpt-4.1-mini",
        input: `
You are DataVault AI assistant.

Answer briefly and clearly.

Context:
${context}

Question:
${query}
`
    });

res.status(200).json({
    response:response.output_text
})
}