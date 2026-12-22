import type { Metadata } from "next"
import Link from "next/link"
import { FeedbackForm } from "@/components/feedback-form"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Feedback",
  description: "Send feedback, bug reports, or suggestions for FusionTik TikTok downloader.",
  alternates: {
    canonical: `${siteConfig.url}/feedback`,
  },
}

export default function FeedbackPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold">Feedback</h1>
      <p className="text-muted-foreground leading-relaxed">
        We value your feedback about {siteConfig.name}. Share suggestions, report bugs, or tell us
        about your experience using our TikTok downloader.
      </p>

      <FeedbackForm />

      <p className="text-sm text-muted-foreground">
        <Link href="/" className="text-blue-500 hover:underline">
          Back to FusionTik downloader
        </Link>
      </p>
    </div>
  )
}
