import Head from 'next/head'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>About - Neheere Sunset Gallery</title>
        <meta name="description" content="Learn more about the Neheere Sunset Gallery" />
      </Head>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">About Neheere Sunset Gallery</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Welcome to Neheere Sunset Gallery, a curated collection of the world's most breathtaking sunset photographs. 
              Our gallery celebrates the beauty of golden hour and the magic that happens when day transitions to night.
            </p>
            
            <h2 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-6">
              We believe that sunsets are nature's most beautiful gift to humanity. Each photograph in our gallery 
              tells a story of wonder, peace, and the incredible diversity of our planet's landscapes.
            </p>
            
            <h2 className="text-2xl font-semibold text-foreground mb-4">Featured Locations</h2>
            <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
              <li>Tuscany, Italy - Rolling hills and cypress trees</li>
              <li>Santorini, Greece - Aegean Sea and white architecture</li>
              <li>Maldives - Tropical paradise and crystal waters</li>
              <li>Grand Canyon, USA - Dramatic desert landscapes</li>
              <li>Bali, Indonesia - Sacred temples and spiritual beauty</li>
              <li>Patagonia, Chile - Mountain peaks and wilderness</li>
            </ul>
            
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
