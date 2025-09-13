export async function generateImage(prompt: string): Promise<string> {
  // TODO: wire to your preferred provider (OpenAI, Stability, etc.)
  return `https://dummyimage.com/1024x1024/000/fff&text=${encodeURIComponent(prompt)}`;
}