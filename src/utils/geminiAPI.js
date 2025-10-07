// Gemini API Helper Functions
const API_KEY = ""; // Add your Gemini API key here

export const callGeminiAPI = async (prompt, model = 'gemini-2.0-flash-exp', retries = 3, delay = 1000) => {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
  const payload = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }]
  };

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        return candidate.content.parts[0].text;
      } else {
        throw new Error("Invalid response structure from API");
      }
    } catch (error) {
      console.error(`Attempt ${i + 1} failed:`, error);
      if (i < retries - 1) {
        await new Promise(res => setTimeout(res, delay * Math.pow(2, i)));
      } else {
        return "Sorry, I couldn't think of anything right now. Please try again!";
      }
    }
  }
};

export const callGeminiTTS_API = async (textToSpeak, retries = 3, delay = 1000) => {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-tts-exp:generateContent?key=${API_KEY}`;
  const payload = {
    contents: [{
      parts: [{
        text: `Read this story in a gentle, encouraging voice for a child: ${textToSpeak}`
      }]
    }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: "Leda"
          }
        }
      }
    },
    model: "gemini-2.0-flash-tts-exp"
  };

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const part = result?.candidates?.[0]?.content?.parts?.[0];
      const audioData = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType;

      if (audioData && mimeType && mimeType.startsWith("audio/")) {
        return { audioData, mimeType };
      } else {
        throw new Error("Invalid audio response structure from API");
      }
    } catch (error) {
      console.error(`TTS Attempt ${i + 1} failed:`, error);
      if (i < retries - 1) {
        await new Promise(res => setTimeout(res, delay * Math.pow(2, i)));
      } else {
        return null;
      }
    }
  }
};
