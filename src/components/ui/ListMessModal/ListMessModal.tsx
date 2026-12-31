"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import styles from "./ListMessModal.module.css";
import { submitEnquiry } from "../../../services/enquiryService";
import type { EnquiryPayload } from "../../../types/enquiry";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type SubmitStatus = {
  type: "success" | "error";
  title: string;
  message: string;
} | null;

const INITIAL_FORM = {
  ownerName: "",
  messName: "",
  email: "",
  phone: "",
  country: "",
  message: "",
};

export default function ListMessModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>(null);

  const handleClose = useCallback(() => {
    setStatus(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  /* handle input */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* submit to API */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload: EnquiryPayload = {
        Name: form.ownerName,
        email: form.email,
        phone: form.phone,
        message: form.message,
        messname: form.messName,
        country: form.country,
      };

      await submitEnquiry(payload);

      setForm(INITIAL_FORM);
      setStatus({
        type: "success",
        title: "Enquiry Submitted!",
        message:
          "Thank you for reaching out. We’ve received your mess details and our team will contact you shortly.",
      });
    } catch (err) {
      console.error(err);
      const apiMessage =
        axios.isAxiosError<{ message?: string }>(err) &&
        typeof err.response?.data?.message === "string" &&
        err.response.data.message.trim().length > 0
          ? err.response.data.message.trim()
          : "We couldn’t submit your enquiry right now. Please check your connection and try again.";

      setStatus({
        type: "error",
        title: "Submission Failed",
        message: apiMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles["modal-overlay"]} onClick={handleClose}>
      <div
        className={`${styles["modal-card"]} ${
          status ? styles["modal-card-status"] : ""
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={
          status ? "list-mess-status-title" : "list-mess-modal-title"
        }
        onClick={(e) => e.stopPropagation()}
      >
        {status ? (
          <div
            className={styles["status-view"]}
            role={status.type === "error" ? "alert" : "status"}
          >
            <div
              className={`${styles["status-icon-wrap"]} ${
                status.type === "success"
                  ? styles["status-icon-success"]
                  : styles["status-icon-error"]
              }`}
              aria-hidden="true"
            >
              {status.type === "success" ? (
                <CheckCircle2 size={36} strokeWidth={2.2} />
              ) : (
                <AlertCircle size={36} strokeWidth={2.2} />
              )}
            </div>

            <span
              className={`${styles["status-pill"]} ${
                status.type === "success"
                  ? styles["status-pill-success"]
                  : styles["status-pill-error"]
              }`}
            >
              {status.type === "success" ? "Received" : "Something went wrong"}
            </span>

            <h2 id="list-mess-status-title" className={styles["status-title"]}>
              {status.title}
            </h2>

            <p className={styles["status-message"]}>{status.message}</p>

            <div className={styles["status-actions"]}>
              {status.type === "success" ? (
                <button
                  type="button"
                  className={styles["status-btn-primary"]}
                  onClick={handleClose}
                >
                  Done
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className={styles["status-btn-primary"]}
                    onClick={() => setStatus(null)}
                  >
                    Try Again
                  </button>
                  <button
                    type="button"
                    className={styles["status-btn-secondary"]}
                    onClick={handleClose}
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <>
            <h2 id="list-mess-modal-title" className={styles["modal-title"]}>
              List Your Mess
            </h2>

            <form className={styles["modal-form"]} onSubmit={handleSubmit}>
              <input
                name="ownerName"
                aria-label="Mess Owner Name"
                placeholder="Mess Owner Name"
                value={form.ownerName}
                onChange={handleChange}
                required
              />

              <input
                name="messName"
                aria-label="Mess Name"
                placeholder="Mess Name"
                value={form.messName}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                aria-label="Email address"
                placeholder="Mess Mail ID"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                aria-label="Phone number"
                placeholder="Phone No"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                name="country"
                aria-label="Country"
                placeholder="Country"
                value={form.country}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                aria-label="Additional message"
                placeholder="Additional Message"
                rows={3}
                value={form.message}
                onChange={handleChange}
              />

              <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </>
        )}

        <button
          type="button"
          className={styles["close-btn"]}
          onClick={handleClose}
          aria-label="Close modal"
        >
          <X size={18} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
