"use client";

import { useEffect } from "react";

function toggleFormState(
  form: HTMLFormElement,
  state: "idle" | "success" | "error",
  message?: string,
) {
  const wrapper = form.closest(".w-form");
  const success = wrapper?.querySelector<HTMLElement>(".w-form-done");
  const failure = wrapper?.querySelector<HTMLElement>(".w-form-fail");

  if (state === "success") {
    form.style.display = "none";
    if (success) {
      success.style.display = "block";
      if (message) {
        success.textContent = message;
      }
    }
    if (failure) {
      failure.style.display = "none";
    }
    return;
  }

  if (state === "error") {
    if (failure) {
      failure.style.display = "block";
      if (message) {
        failure.textContent = message;
      }
    }
    if (success) {
      success.style.display = "none";
    }
    return;
  }

  form.style.display = "";
  if (success) {
    success.style.display = "none";
  }
  if (failure) {
    failure.style.display = "none";
  }
}

function serializeForm(form: HTMLFormElement) {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  if (!payload["Source page"]) {
    payload["Source page"] = window.location.pathname;
  }
  if (!payload["Source link"]) {
    payload["Source link"] = window.location.href;
  }

  return payload;
}

export function FormBridge() {
  useEffect(() => {
    const forms = Array.from(
      document.querySelectorAll<HTMLFormElement>(
        'form[id="email-form"], form[name="email-form"], form[data-name="Email Form"]',
      ),
    );

    const cleanups = forms.map((form) => {
      toggleFormState(form, "idle");

      const handleSubmit = async (event: SubmitEvent) => {
        event.preventDefault();

        const submitButton =
          form.querySelector<HTMLInputElement>('input[type="submit"]') ||
          form.querySelector<HTMLButtonElement>('button[type="submit"]');
        const originalLabel = submitButton?.value;

        if (submitButton instanceof HTMLInputElement) {
          submitButton.disabled = true;
          submitButton.value = "Submitting...";
        } else if (submitButton instanceof HTMLButtonElement) {
          submitButton.disabled = true;
          submitButton.textContent = "Submitting...";
        }

        try {
          const response = await fetch("/api/forms/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(serializeForm(form)),
          });

          if (!response.ok) {
            throw new Error("Submission failed");
          }

          toggleFormState(
            form,
            "success",
            "Thank you. Your message has been received.",
          );
        } catch {
          toggleFormState(
            form,
            "error",
            "Something went wrong while submitting the form. Please try again.",
          );
        } finally {
          if (submitButton instanceof HTMLInputElement) {
            submitButton.disabled = false;
            submitButton.value = originalLabel || "Submit";
          } else if (submitButton instanceof HTMLButtonElement) {
            submitButton.disabled = false;
            submitButton.textContent = originalLabel || "Submit";
          }
        }
      };

      form.addEventListener("submit", handleSubmit);
      return () => form.removeEventListener("submit", handleSubmit);
    });

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, []);

  return null;
}
