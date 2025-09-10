import Head from 'next/head'
import Link from 'next/link'

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>Gallery - Neheere Sunset Gallery</title>
        <meta name="description" content="Browse our complete collection of sunset photographs" />
      </Head>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Complete Gallery</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 1, title: "Golden Hour Landscape", location: "Tuscany, Italy" },
              { id: 2, title: "Golden Sky Dreams", location: "Santorini, Greece" },
              { id: 3, title: "Colorful Horizon Magic", location: "Maldives" },
              { id: 4, title: "Dramatic Cloud Formation", location: "Grand Canyon, USA" },
              { id: 5, title: "Ocean Sunset Reflection", location: "Bali, Indonesia" },
              { id: 6, title: "Mountain Silhouette", location: "Patagonia, Chile" },
            ].map((photo) => (
              <div key={photo.id} className="bg-card rounded-lg border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted"></div>
                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground mb-2">{photo.title}</h3>
                  <p className="text-sm text-muted-foreground">{photo.location}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Link 
              href="/" 
              className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
