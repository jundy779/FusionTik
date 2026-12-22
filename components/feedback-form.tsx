"use client"

import { useState } from "react"
import { Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const EMAIL = "hello@fusionify.id"
const WHATSAPP = "6283111380628"

/** Menyusun pesan lalu membukanya di WhatsApp atau aplikasi email pengguna. */
export function FeedbackForm() {
  const [message, setMessage] = useState("")
  const text = message.trim()

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Feedback FusionTik:\n${text}`)}`,
      "_blank",
      "noopener,noreferrer",
    )
  }

  const sendEmail = () => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Feedback FusionTik")}&body=${encodeURIComponent(text)}`
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">
          Message
        </label>
        <Textarea
          id="message"
          rows={6}
          maxLength={1500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your issue or suggestion. Include the TikTok link if a download failed."
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button type="button" onClick={sendWhatsApp} disabled={!text}>
          <MessageCircle className="mr-2 h-4 w-4" />
          Send via WhatsApp
        </Button>
        <Button type="button" variant="outline" onClick={sendEmail} disabled={!text}>
          <Mail className="mr-2 h-4 w-4" />
          Send via email
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Your message opens in WhatsApp or your email app, ready to send. You can also write to{" "}
        <a href={`mailto:${EMAIL}`} className="text-blue-500 hover:underline">
          {EMAIL}
        </a>
        .
      </p>
    </div>
  )
}
