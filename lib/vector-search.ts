import { prisma } from './db'
import { generateEmbedding, cosineSimilarity } from './embeddings'

export interface SearchResult {
  galleryId: string
  score: number
  gallery: any // Gallery data
}

// Search galleries using semantic similarity
export async function semanticSearch(query: string, limit: number = 20): Promise<SearchResult[]> {
  try {
    // Generate embedding for the search query
    const { embedding: queryEmbedding } = await generateEmbedding(query)

    // Get all galleries with their tags for semantic matching
    const galleries = await prisma.gallery.findMany({
      include: {
        images: {
          take: 3,
          orderBy: { createdAt: 'asc' }
        }
      }
    })

    // Calculate similarity scores
    const results: SearchResult[] = galleries.map(gallery => {
      // Create a text representation of the gallery for embedding comparison
      const galleryText = `${gallery.name} ${gallery.description} ${gallery.tags.join(' ')}`

      // For now, we'll use a simple keyword-based approach
      // In production, you'd store pre-computed embeddings for galleries
      const score = calculateKeywordSimilarity(query.toLowerCase(), galleryText.toLowerCase())

      return {
        galleryId: gallery.id,
        score,
        gallery
      }
    })

    // Sort by score and return top results
    return results
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

  } catch (error) {
    console.error('Error in semantic search:', error)
    throw new Error('Search failed')
  }
}

// Simple keyword-based similarity (fallback when embeddings aren't available)
function calculateKeywordSimilarity(query: string, text: string): number {
  const queryWords = query.toLowerCase().split(/\s+/)
  const textWords = text.toLowerCase().split(/\s+/)

  let score = 0
  const querySet = new Set(queryWords)

  // Exact word matches
  for (const word of querySet) {
    if (textWords.includes(word)) {
      score += 1
    }
  }

  // Partial matches
  for (const queryWord of queryWords) {
    for (const textWord of textWords) {
      if (textWord.includes(queryWord) || queryWord.includes(textWord)) {
        score += 0.5
      }
    }
  }

  // Normalize by query length
  return score / Math.max(queryWords.length, 1)
}

// Update search index with new gallery embeddings
export async function updateSearchIndex(galleryId: string, tags: string[], description: string) {
  try {
    const searchText = `${tags.join(' ')} ${description}`.toLowerCase()

    // Check if index entry exists
    const existingIndex = await prisma.searchIndex.findUnique({
      where: { query: searchText }
    })

    if (existingIndex) {
      // Update existing entry
      await prisma.searchIndex.update({
        where: { query: searchText },
        data: {
          resultGalleryIds: {
            push: galleryId
          },
          lastUpdated: new Date()
        }
      })
    } else {
      // Create new entry (in production, you'd generate embeddings here)
      await prisma.searchIndex.create({
        data: {
          query: searchText,
          resultGalleryIds: [galleryId],
          semanticEmbedding: [], // Empty for now, would be populated with actual embeddings
          queriedCount: 0
        }
      })
    }
  } catch (error) {
    console.error('Error updating search index:', error)
  }
}

