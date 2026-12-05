
import { useEffect, useState } from 'react'
import { cleanSnippet } from '../utils/cleanSnippet'

function HistoricalResearch() {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        async function fetchArticles() {
            setLoading(true)
            setError('')

            try {
                const response = await fetch(
                    'https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=history%20of%20firearms&format=json&origin=*&srlimit=5'
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch articles.')
                }

                const data = await response.json()
                setArticles(data.query.search)
            } catch {
                setError(
                    'Unable to retrieve historical records. Please try again.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchArticles()
    }, [retryCount])

    return (
        <section className="historical-research">
            <div className="section-heading">
                <h2>HISTORICAL RESEARCH FEED</h2>
                <span>// EXTERNAL KNOWLEDGE DATABASE</span>
            </div>

            {loading && (
                <div className="research-grid skeleton-grid">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <article
                            className="research-card skeleton-card"
                            key={index}
                        >
                            <div className="skeleton skeleton-meta"></div>
                            <div className="skeleton skeleton-title"></div>

                            <div className="skeleton skeleton-text"></div>
                            <div className="skeleton skeleton-text"></div>
                            <div className="skeleton skeleton-text short"></div>

                            <div className="skeleton skeleton-link"></div>
                        </article>
                    ))}
                </div>
            )}

            {!loading && error && (
                <div className="research-status research-error">
                    <p>{error}</p>

                    <button
                        type="button"
                        className="button button-primary"
                        onClick={() => setRetryCount((count) => count + 1)}
                    >
                        RETRY ↻
                    </button>
                </div>
            )}

            {!loading && !error && (
                <div className="research-grid">

                    {articles.map((article) => (
                        <article className="research-card" key={article.pageid}>
                            <div className="research-card-meta">
                                WIKIPEDIA ARCHIVE
                            </div>

                            <h3>{article.title}</h3>

                            <p>{cleanSnippet(article.snippet)}</p>

                            <a
                                href={`https://en.wikipedia.org/?curid=${article.pageid}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                READ ARTICLE ↗
                            </a>
                        </article>
                    ))}

                </div>
            )}
        </section>
    )
}

export default HistoricalResearch
