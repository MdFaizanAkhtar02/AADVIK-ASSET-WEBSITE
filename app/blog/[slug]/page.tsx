'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import { getBlogPostBySlug } from '@/lib/blog-posts'
import { useEffect, useState } from 'react'

export default function BlogPostPage() {
  const params = useParams()
  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.slug) {
      const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug
      const foundPost = getBlogPostBySlug(slug)
      
      if (foundPost) {
        setPost(foundPost)
      }
      setLoading(false)
    }
  }, [params.slug])

  if (loading) {
    return <div className="min-h-screen pt-32 text-center">Loading...</div>
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="text-primary hover:text-primary/80">
            ← Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background pt-28 pb-20">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 max-w-4xl mb-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>
      </div>

      <article className="container mx-auto px-4 max-w-4xl">
        {/* Article Header */}
        <header className="mb-12">
          {/* Category Badge */}
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded mb-4">
            {post.category}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground text-sm border-y border-border/30 py-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div className="mb-12">
          <div className="text-foreground/80 leading-8 space-y-6 text-base">
            {post.content.split('\n\n').map((section, index) => {
              const trimmed = section.trim()
              if (!trimmed) return null

              // Handle images
              if (trimmed.startsWith('![')) {
                const imageMatch = trimmed.match(/!\[(.*?)\]\((.*?)\)/)
                if (imageMatch) {
                  return (
                    <figure key={index} className="my-8 rounded-lg overflow-hidden">
                      <img 
                        src={imageMatch[2]} 
                        alt={imageMatch[1]}
                        className="w-full h-auto object-cover rounded-lg border border-border/30"
                      />
                      <figcaption className="text-xs text-muted-foreground mt-2 italic">
                        {imageMatch[1]}
                      </figcaption>
                    </figure>
                  )
                }
              }

              // Handle headings
              if (trimmed.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-3xl font-sans font-bold mt-10 mb-4 text-foreground">
                    {trimmed.replace(/^# /, '')}
                  </h1>
                )
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-sans font-bold mt-8 mb-4 text-foreground">
                    {trimmed.replace(/^## /, '')}
                  </h2>
                )
              }
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-bold mt-6 mb-3 text-foreground">
                    {trimmed.replace(/^### /, '')}
                  </h3>
                )
              }

              // Handle bullet lists
              if (trimmed.split('\n').some(line => line.trim().startsWith('-'))) {
                const listItems = trimmed.split('\n').filter(line => line.trim().startsWith('-'))
                return (
                  <ul key={index} className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                    {listItems.map((item, i) => (
                      <li key={i}>
                        {item.trim().replace(/^-\s?/, '')}
                      </li>
                    ))}
                  </ul>
                )
              }

              // Regular paragraphs with bold text support
              const formattedText = trimmed.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')

              return (
                <p 
                  key={index} 
                  className="text-foreground/80 leading-8"
                  dangerouslySetInnerHTML={{ __html: formattedText }}
                />
              )
            })}
          </div>
        </div>

        {/* Article Footer */}
        <div className="border-t border-border/30 pt-8">
          {/* Key Takeaways */}
          <div className="bg-card/50 border border-border/30 rounded p-6 mb-8">
            <h3 className="font-bold text-foreground mb-4">Key Takeaways</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>{post.excerpt}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>Understanding these concepts helps make informed investment decisions</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>Consult with AMFI-certified advisors for personalized guidance</span>
              </li>
            </ul>
          </div>

          {/* CTA Section */}
          <div className="p-6 bg-primary/5 border border-primary/20 rounded">
            <p className="text-foreground/80 mb-4 text-sm">
              Need expert advice on your investment strategy?
            </p>
            <Link 
              href="/contact" 
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors text-sm"
            >
              Request a Quote Today
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      <div className="container mx-auto px-4 max-w-4xl mt-16 pt-12 border-t border-border/20">
        <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm">
          ← View All Articles
        </Link>
      </div>
    </main>
  )
}
