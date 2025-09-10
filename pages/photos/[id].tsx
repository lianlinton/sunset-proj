import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function PhotoDetail() {
  const router = useRouter()
  const { id } = router.query

  // Sample photo data - in a real app, this would come from an API
  const photos = {
    '1': {
      title: "Golden Hour Landscape",
      location: "Tuscany, Italy",
      photographer: "Marco Antonelli",
      description: "A breathtaking landscape bathed in the warm glow of golden hour, creating perfect silhouettes against the vibrant sky."
    },
    '2': {
      title: "Golden Sky Dreams", 
      location: "Santorini, Greece",
      photographer: "Elena Papadopoulos",
      description: "Layers of golden clouds stretch across the evening sky, painting nature's most beautiful canvas with warm, dreamy hues."
    },
    '3': {
      title: "Colorful Horizon Magic",
      location: "Maldives", 
      photographer: "Ahmed Rasheed",
      description: "A spectacular display of colors dancing across the horizon as day transitions to night, creating a magical atmosphere."
    }
  }

  const photo = photos[id as keyof typeof photos]

  if (!photo) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Photo Not Found</h1>
          <Link href="/" className="text-primary hover:underline">← Back to Gallery</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>{photo.title} - Neheere Sunset Gallery</title>
        <meta name="description" content={photo.description} />
      </Head>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link 
              href="/" 
              className="inline-flex items-center text-primary hover:underline mb-4"
            >
              ← Back to Gallery
            </Link>
          </div>
          
          <div className="bg-card rounded-lg border overflow-hidden">
            <div className="aspect-video bg-muted"></div>
            <div className="p-6">
              <h1 className="text-3xl font-bold text-card-foreground mb-4">{photo.title}</h1>
              <div className="space-y-2 text-muted-foreground mb-4">
                <p><strong>Location:</strong> {photo.location}</p>
                <p><strong>Photographer:</strong> {photo.photographer}</p>
              </div>
              <p className="text-card-foreground">{photo.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
