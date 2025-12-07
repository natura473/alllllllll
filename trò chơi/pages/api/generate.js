import OpenAI from 'openai';

// Đảm bảo rằng hàm này chỉ được gọi qua POST
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { apiKey, prompt } = req.body;

  if (!apiKey || !prompt) {
    return res.status(400).json({ message: 'Missing API Key or Prompt. Vui lòng kiểm tra lại đầu vào.' });
  }

  try {
    // 1. Khởi tạo OpenAI Client bằng key DO NGƯỜI DÙNG CUNG CẤP
    const openai = new OpenAI({ apiKey }); 

    // 2. Gọi API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Bạn có thể thay đổi model
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500,
      temperature: 0.7,
    });

    // 3. Trả về kết quả
    res.status(200).json({ result: completion.choices[0].message.content });

  } catch (error) {
    // Xử lý lỗi API (ví dụ: Invalid API Key)
    console.error("OpenAI API Error:", error.message); 
    
    let userMessage = 'Có lỗi xảy ra khi gọi dịch vụ AI.';
    if (error.status === 401) {
        userMessage = 'API Key không hợp lệ. Vui lòng kiểm tra lại Key của bạn.';
    } else if (error.status === 429) {
        userMessage = 'Bạn đã vượt quá hạn mức sử dụng hoặc hết Credit.';
    }

    res.status(500).json({ 
        message: userMessage, 
        details: error.message 
    });
  }
}