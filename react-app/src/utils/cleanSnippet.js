
export function cleanSnippet(html) {
    const text = html
        .replace(/<[^>]*>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

    if (text.length <= 140) {
        return text
    }

    const shortened = text.slice(0, 180)
    const lastSentence = Math.max(
        shortened.lastIndexOf('. '),
        shortened.lastIndexOf('? '),
        shortened.lastIndexOf('! ')
    )

    if (lastSentence > 80) {
        return shortened.slice(0, lastSentence + 1)
    }

    return shortened.slice(0, shortened.lastIndexOf(' ')) + '...'
}
