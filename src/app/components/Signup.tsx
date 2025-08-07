"use client"

import { useState } from "react"
import { PopoverFormButton } from "@/components/ui/popover-form"

export default function CustomFeedbackForm() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setFormState("loading")

    setTimeout(() => {
      setFormState("success")
      setFormData({
        name: "",
        email: "",
        message: "",
      })
    }, 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 rounded-lg shadow-md bg-white dark:bg-neutral-900">
      <input
        name="name"
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="mb-3 w-full p-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="mb-3 w-full p-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent"
      />
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
        required
        className="mb-4 w-full p-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent"
        rows={4}
      />

      <PopoverFormButton loading={formState === "loading"} />
    </form>
  )
}
