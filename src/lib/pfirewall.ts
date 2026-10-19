const PFIREWALL_API_URL =
  process.env.PFIREWALL_API_URL!;

const PFIREWALL_LICENSE_ID =
  process.env.PFIREWALL_LICENSE_ID!;

const PFIREWALL_SECRET =
  process.env.PFIREWALL_SECRET!;

const PFIREWALL_ALLOW_URL =
  process.env.PFIREWALL_ALLOW_URL ||
  "/protected";

const PFIREWALL_BLOCK_URL =
  process.env.PFIREWALL_BLOCK_URL ||
  "/access-denied";


async function createSignature(
  payload: string,
  secret: string
) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );

  return Array.from(
    new Uint8Array(signature)
  )
    .map((byte) =>
      byte.toString(16).padStart(2, "0")
    )
    .join("");
}


export async function verifyPfirewall(
  ip: string,
  userAgent = "",
  accept = "",
  language = ""
) {
  const timestamp =
    Math.floor(Date.now() / 1000).toString();

  const payload =
    `${timestamp}|${ip}|${PFIREWALL_LICENSE_ID}`;

  const signature = await createSignature(
    payload,
    PFIREWALL_SECRET
  );

  try {
    const response = await fetch(
      PFIREWALL_API_URL,
      {
        method: "GET",

        headers: {
          "x-license-id":
            PFIREWALL_LICENSE_ID,

          "x-timestamp":
            timestamp,

          "x-request-sig":
            signature,

          "x-client-ip":
            ip,

          "x-client-user-agent":
            userAgent,

          "x-client-accept":
            accept,

          "x-client-language":
            language,
        },

        cache: "no-store",
      }
    );

    if (!response.ok) {
      return {
        decision: "BLOCK",
        score: 0,
        reason:
          "Pfirewall verification failed",
        redirect_url:
          PFIREWALL_BLOCK_URL,
      };
    }

    const result =
      await response.json();

    return {
      ...result,

      redirect_url:
        result.decision === "ALLOW"
          ? PFIREWALL_ALLOW_URL
          : PFIREWALL_BLOCK_URL,
    };

  } catch {
    return {
      decision: "BLOCK",
      score: 0,
      reason:
        "Pfirewall connection failed",
      redirect_url:
        PFIREWALL_BLOCK_URL,
    };
  }
}