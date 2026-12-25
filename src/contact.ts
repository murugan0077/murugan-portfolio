export interface Inquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function submitInquiry(data: Inquiry, key?: string, send = fetch) {
  const { name, email, subject, message } = data;
  if (!name.trim() || name.length > 100 || email.length > 254 ||
      !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
      subject.length > 150 || /[\r\n]/.test(name + subject) ||
      !message.trim() || message.length > 4000) return 'invalid';
  if (!key?.trim()) return 'unconfigured';

  try {
    const response = await send('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key.trim(),
        name: name.trim(),
        email,
        subject: `Portfolio | ${subject.trim() || 'New inquiry'}`,
        message: message.trim(),
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (response.status === 429) return 'limited';
    if (response.ok && (await response.json()).success === true) return 'accepted';
  } catch {
    // Keep the draft intact if the request or JSON response fails.
  }
  return 'failed';
}
