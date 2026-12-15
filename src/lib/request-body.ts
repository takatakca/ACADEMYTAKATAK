/** Request limits are bytes on the actual stream, not UTF-16 string length.
 * Content-Length is an early hint only; the stream is always counted.
 * This does not replace upstream request timeouts/concurrency limits.
 */
export class BodyTooLargeError extends Error {
  constructor() { super("request_too_large"); this.name = "BodyTooLargeError"; }
}

export function isJsonMediaType(value: string | null): boolean {
  return value?.split(";")[0].trim().toLowerCase() === "application/json";
}

export async function readBoundedUtf8Body(request: Request, maxBytes: number): Promise<string> {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) throw new Error("invalid_body_limit");
  const body = request.body;
  const declared = request.headers.get("content-length");
  if (declared !== null) {
    if (!/^\d+$/.test(declared)) {
      void body?.cancel().catch(() => {});
      throw new Error("invalid_content_length");
    }
    if (Number(declared) > maxBytes) {
      void body?.cancel().catch(() => {});
      throw new BodyTooLargeError();
    }
  }
  if (!body) return "";
  const reader = body.getReader();
  const decoder = new TextDecoder("utf-8", {fatal: true});
  let bytes = 0;
  let result = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > maxBytes) throw new BodyTooLargeError();
      result += decoder.decode(chunk.value, {stream: true});
    }
    return result + decoder.decode();
  } catch (error) {
    // Do not wait on a potentially slow sender's cancellation acknowledgment.
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}
