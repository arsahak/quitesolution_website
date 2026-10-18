"use server";

const API = `${process.env.NEXT_PUBLIC_API_URL || "https://arsahak-portfoliov2-backend.vercel.app"}/api/v1`;

export type ContactInquiryInput = {
  name: string;
  email: string;
  phone?: string;
  projectName?: string;
  projectType?: string;
  message?: string;
};

type ContactInquiryResult = {
  ok: boolean;
  data?: { conversationId: string };
  error?: string;
};

export async function submitContactInquiryAction(
  input: ContactInquiryInput,
): Promise<ContactInquiryResult> {
  try {
    const response = await fetch(`${API}/messages/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      cache: "no-store",
    });
    const body = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        error: body?.message || "Your inquiry could not be sent.",
      };
    }

    return { ok: true, data: body.data };
  } catch {
    return {
      ok: false,
      error: "The message service is unavailable. Please try again.",
    };
  }
}
