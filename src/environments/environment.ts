const baseUrl= 'https://nodejslab-production.up.railway.app';
//const baseUrl= 'http://localhost:3000';

export const environment = {
    production: false,
    baseUrl: baseUrl,
    apiKeyUrl: baseUrl + '/api/geminikey/',
    apiUrlGeminiChat: baseUrl + '/api/geminichat',
    apiUrlDeepSeekChat: baseUrl + '/api/deepseekchat',
    apiUrlMistralChat: baseUrl + '/api/mistralchat',
    apiUrlChatGPTChat: baseUrl + '/api/chatgptchat',
    apiUrlChatGPTPrompt: baseUrl + '/api/chatgptprompt',
    apiUrlChatGPTGenImage: baseUrl + '/api/chatgptgenimage',
    featureFlags: {
      Gemini: true,
      ChatGPT: true,
      Deepseek: false,
      Mistral: false,
      PromptSampleText: false
    },
};
