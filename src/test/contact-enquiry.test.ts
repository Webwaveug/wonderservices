import { describe, expect, it } from "vitest";
import { contactEnquirySchema, prepareContactEmail } from "@/lib/contact-enquiry";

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
  it("addresses the prepared enquiry to wonderservices2@gmail.com with the required phone", () => {
    const url = prepareContactEmail(enquiry);
    expect(url.split("?")[0]).toBe("mailto:wonderservices2@gmail.com");
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("body")).toContain("Phone Number: +14244819434");
    expect(params.get("subject")).toBe("Enquiry: Artist Management");
  });
});