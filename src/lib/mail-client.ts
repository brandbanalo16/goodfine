type MailType = 'contact' | 'product' | 'newsletter'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)

export async function submitMail(type: MailType, data: Record<string, unknown>) {
  const response = await fetch('/api/mail', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, data }),
  })

  let result: unknown
  try {
    result = await response.json()
  } catch {
    throw new Error('The mail server returned an invalid response.')
  }

  if (!response.ok) {
    const message = isRecord(result) && typeof result.error === 'string' ? result.error : 'Unable to send email.'
    const details =
      isRecord(result) && Array.isArray(result.details)
        ? result.details.filter((detail): detail is string => typeof detail === 'string').join(' ')
        : ''
    throw new Error(details ? `${message} ${details}` : message)
  }

  if (!isRecord(result) || result.success !== true) {
    throw new Error('The mail server did not confirm the submission.')
  }
}
