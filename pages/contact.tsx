import Head from 'next/head'
import Link from 'next/link'

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>Contact - Neheere Sunset Gallery</title>
        <meta name="description" content="Get in touch with the Neheere Sunset Gallery team" />
      </Head>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Contact Us</h1>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Get in Touch</h2>
              <p className="text-muted-foreground mb-4">
                We'd love to hear from you! Whether you have questions about our gallery, 
                want to submit your own sunset photographs, or just want to share your thoughts.
              </p>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Contact Information</h3>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>Email:</strong> hello@neheeregallery.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Sunset Boulevard, Golden Hour City, CA 90210</p>
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Submit Your Photos</h3>
              <p className="text-muted-foreground mb-4">
                Have a stunning sunset photograph you'd like to share? We're always looking 
                for new talent and beautiful moments to feature in our gallery.
              </p>
              <p className="text-muted-foreground">
                Send your submissions to: submissions@neheeregallery.com
              </p>
            </div>
            
            <div className="mt-8">
              <Link 
                href="/" 
                className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                ← Back to Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
