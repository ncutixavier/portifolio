import { contactEndpoint, sendContactMessage } from "./contact";

const message = { name: "A visitor", email: "visitor@example.com", message: "I have a project in mind." };
const originalFetch = global.fetch;

afterEach(() => { global.fetch = originalFetch; });

test.each([true, "true"])("accepts the provider's success format %s and supplies reply information", async success => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success, message: "Form successfully submitted" }) });
  const controller = new AbortController();
  await sendContactMessage(message, controller.signal);
  expect(global.fetch).toHaveBeenCalledWith(contactEndpoint, expect.objectContaining({ method: "POST", signal: controller.signal }));
  const body = JSON.parse(global.fetch.mock.calls[0][1].body);
  expect(body).toEqual(expect.objectContaining(message));
  expect(body._honey).toBe("");
});

test.each([
  { ok: true, result: { success: "false", message: "Please try again" } },
  { ok: false, result: { success: true } },
  { ok: true, result: {} },
  { ok: true, result: { success: true, message: "Please activate this form by checking your email" } },
])("does not report success for rejected, malformed, or unactivated responses: %j", async ({ ok, result }) => {
  global.fetch = jest.fn().mockResolvedValue({ ok, json: async () => result });
  await expect(sendContactMessage(message)).rejects.toThrow();
});

test("propagates network and invalid JSON failures", async () => {
  global.fetch = jest.fn().mockRejectedValue(new TypeError("Failed to fetch"));
  await expect(sendContactMessage(message)).rejects.toThrow("Failed to fetch");
  global.fetch.mockResolvedValue({ ok: true, json: async () => { throw new SyntaxError("Invalid JSON"); } });
  await expect(sendContactMessage(message)).rejects.toThrow("Invalid JSON");
});
