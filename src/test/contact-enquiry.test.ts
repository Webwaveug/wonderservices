import { describe, expect, it } from "vitest";
import { contactEnquirySchema } from "@/lib/contact-enquiry";

const enquiry = { name: "Test Visitor", email: "visitor@example.com", phone: "+14244819434", service: "Artist Management", message: "I would like to discuss artist management." };

describe("Contact enquiry phone number", () => {
  it("requires a phone number", () => {
    expect(contactEnquirySchema.safeParse({ ...enquiry, phone: "" }).success).toBe(false);
  });
  it("accepts an international phone number", () => {
    expect(contactEnquirySchema.safeParse(enquiry).success).toBe(true);
  });
  it("rejects invalid phone text", () => {
    expect(contactEnquirySchema.safeParse({ ...enquiry, phone: "not a phone" }).success).toBe(false);
  });
});