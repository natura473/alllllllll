import { useState } from 'react';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [prompt, setPrompt] = useState('Viết một câu chuyện ngắn về một con mèo biết lập trình.');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');

    if (!apiKey) {
      setError('Vui lòng nhập API Key của bạn.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Gửi Key và Prompt đến API Route (Back-end)
        body: JSON.stringify({ apiKey, prompt }), 
      });

      const data = await response.json();

      if (response.status !== 200) {
        // Xử lý lỗi từ API Route (ví dụ: Key không hợp lệ)
        throw new Error(data.message || 'Có lỗi xảy ra khi gọi API.');
      }

      setResult(data.result);
    } catch (error) {
      console.error(error);
      setError(`Lỗi: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>🤖 AI App chạy trên Vercel</h1>
      <p>Vui lòng nhập API Key OpenAI của bạn để ứng dụng hoạt động.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="apiKey" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            OpenAI API Key:
          </label>
          {/* Key được ẩn */}
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Nhập sk-..."
            required
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="prompt" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Yêu cầu (Prompt):
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="4"
            required
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '10px 20px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          {loading ? 'Đang xử lý...' : 'Tạo Nội dung'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fdd', border: '1px solid #f00', borderRadius: '4px', color: '#f00' }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
          <h2>💡 Kết quả AI</h2>
          <pre style={{ whiteSpace: 'pre-wrap', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px', border: '1px solid #ddd' }}>
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}