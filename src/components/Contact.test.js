import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import Contact from "./Contact";
import { sendContactMessage } from "../services/contact";

jest.mock("../services/contact", () => ({ sendContactMessage: jest.fn() }));

const fillForm = () => {
  fireEvent.change(screen.getByLabelText(/Your name/), { target: { value: "  A visitor  " } });
  fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "visitor@example.com" } });
  fireEvent.change(screen.getByLabelText(/What are you thinking/), { target: { value: "I have a project in mind." } });
};
const submit = () => fireEvent.submit(screen.getByRole("form", { name: "Send Xavier a message" }));

beforeEach(() => { jest.clearAllMocks(); });

test("validates fields, focuses the first error, and never sends an invalid form", () => {
  render(<Contact />);
  submit();
  expect(screen.getByLabelText(/Your name/)).toHaveFocus();
  expect(screen.getAllByText(/Please enter|Tell me a little more/)).toHaveLength(3);
  expect(sendContactMessage).not.toHaveBeenCalled();
});

test("prevents duplicate submissions while sending and clears the draft after confirmed success", async () => {
  let resolve;
  sendContactMessage.mockImplementation(() => new Promise(done => { resolve = done; }));
  render(<Contact />);
  fillForm();
  submit();
  submit();
  expect(screen.getByRole("button", { name: /Sending message/ })).toBeDisabled();
  expect(sendContactMessage).toHaveBeenCalledTimes(1);
  expect(sendContactMessage).toHaveBeenCalledWith(expect.objectContaining({ name: "A visitor" }), expect.any(AbortSignal));
  await act(async () => { resolve({ success: true }); });
  expect(screen.getByRole("status")).toHaveTextContent("Message submitted.");
  expect(screen.getByLabelText(/Your name/)).toHaveValue("");
});

test("preserves the draft and exposes direct email after a failed request, then permits a retry", async () => {
  sendContactMessage.mockRejectedValueOnce(new Error("Network failure")).mockResolvedValueOnce({ success: true });
  render(<Contact />);
  fillForm();
  submit();
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("I couldn’t send your message."));
  expect(screen.getByLabelText(/What are you thinking/)).toHaveValue("I have a project in mind.");
  expect(screen.getByRole("link", { name: /Email ncuti60/ })).toHaveAttribute("href", "mailto:ncuti60@gmail.com");
  submit();
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Message submitted."));
});

test("times out a stalled request and preserves the draft without claiming delivery", async () => {
  jest.useFakeTimers();
  sendContactMessage.mockImplementation((values, signal) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(Object.assign(new Error("Aborted"), { name: "AbortError" })));
  }));
  render(<Contact />);
  fillForm();
  submit();
  await act(async () => { jest.advanceTimersByTime(15000); });
  expect(screen.getByRole("status")).toHaveTextContent("I couldn’t confirm delivery.");
  expect(screen.getByLabelText(/What are you thinking/)).toHaveValue("I have a project in mind.");
  expect(screen.getByRole("button", { name: /Send message/ })).toBeEnabled();
  jest.useRealTimers();
});

test("does not submit when the hidden spam trap is populated", () => {
  render(<Contact />);
  fillForm();
  fireEvent.change(document.getElementById("contact-website"), { target: { value: "spam" } });
  submit();
  expect(sendContactMessage).not.toHaveBeenCalled();
});
