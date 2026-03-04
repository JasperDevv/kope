import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { normalizeContactPayload } from "@/lib/forms";

describe("normalizeContactPayload", () => {
  it("maps the exported Webflow field names into the API payload", () => {
    const payload = normalizeContactPayload({
      Email: "hello@example.com",
      Name: "Ada Lovelace",
      "Type of enquiry": "General",
      "Type of enquiry - other": "Other value",
      "Where did you hear about us?": "Search",
      "Hear about us - other": "Other source",
      Message: "Need a migration estimate.",
      "Source page": "/get-started",
      "Source link": "https://www.kope.ai/get-started",
    });

    assert.equal(payload.email, "hello@example.com");
    assert.equal(payload.name, "Ada Lovelace");
    assert.equal(payload.typeOfEnquiry, "General");
    assert.equal(payload.typeOfEnquiryOther, "Other value");
    assert.equal(payload.whereDidYouHearAboutUs, "Search");
    assert.equal(payload.hearAboutUsOther, "Other source");
    assert.match(payload.message || "", /migration/i);
    assert.equal(payload.sourcePage, "/get-started");
  });

  it("rejects invalid emails", () => {
    assert.throws(() =>
      normalizeContactPayload({
        Email: "not-an-email",
      }),
    );
  });
});
