import React, { useState } from "react";
import { Button } from "@/components/ui/button";

// This is your correct URL
const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyDNpMH9-Qk9oUk1r21oS-Qx3Cb9cwcgS9HYuBHO4hfAu6EbZXXJtSgr84BXgW8qA4s/exec";

const initialFormState = {
  name: "",
  email: "",
  countryCode: "+971",
  phoneNumber: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const countryOptions = [
    { code: "+971", label: "🇦🇪 +971" },
    { code: "+44", label: "🇬🇧 +44" },
    { code: "+1", label: "🇺🇸 +1" },
    { code: "+91", label: "🇮🇳 +91" },
    { code: "+92", label: "🇵🇰 +92" },
    { code: "+966", label: "🇸🇦 +966" },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!formData.name || !formData.email || !formData.phoneNumber) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    const combinedPhone = `${formData.countryCode}${formData.phoneNumber.replace(/\D/g, "")}`;

    // Require phone number with country code, e.g. +971501234567
    const phoneWithCountryCodeRegex = /^\+[0-9]{8,15}$/;
    if (!phoneWithCountryCodeRegex.test(combinedPhone)) {
      setErrorMessage("Please enter a valid phone number with country code, e.g. +971 50 1234567.");
      return;
    }

    setIsSubmitting(true);
    try {
      // THE FIX IS HERE: mode: "no-cors" and text/plain
      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // <--- This prevents the Network Error
        headers: {
          "Content-Type": "text/plain", // <--- This prevents the CORS block
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: combinedPhone,
        }),
      });

      // With "no-cors", we can't read the response, so we assume success if it didn't crash.
      setSuccessMessage("Thank you! We will contact you soon.");
      setFormData(initialFormState);
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div className="flex flex-col space-y-1">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className="border rounded px-3 py-2 text-sm"
          placeholder="Your full name"
          required
        />
      </div>

      <div className="flex flex-col space-y-1">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="border rounded px-3 py-2 text-sm"
          placeholder="you@example.com"
          required
        />
      </div>

      <div className="flex flex-col space-y-1">
        <label htmlFor="phoneNumber" className="text-sm font-medium">
          Phone Number or WhatsApp
        </label>
        <div className="flex gap-2">
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className="border rounded px-2 py-2 text-sm bg-white"
          >
            {countryOptions.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="border rounded px-3 py-2 text-sm flex-1"
            placeholder="50 123 4567"
            required
          />
        </div>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}
      {successMessage && (
        <p className="text-sm text-green-600">{successMessage}</p>
      )}

      <Button
        type="submit"
        className="w-full bg-luxury-gold hover:bg-luxury-gold/90 text-sm font-medium disabled:opacity-60"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "I want to know more"}
      </Button>
    </form>
  );
}