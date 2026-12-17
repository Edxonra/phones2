import type { jsPDF } from 'jspdf'

interface BibleApiResponse {
  reference: string
  text: string
  translation_name: string
  translation_note: string
}

export type InvoiceBibleVerse = BibleApiResponse

function isBibleApiResponse(value: unknown): value is BibleApiResponse {
  if (!value || typeof value !== 'object') return false

  const response = value as Record<string, unknown>
  return (
    typeof response.reference === 'string' &&
    typeof response.text === 'string' &&
    typeof response.translation_name === 'string' &&
    typeof response.translation_note === 'string'
  )
}

export async function getRandomNewTestamentVerse(): Promise<InvoiceBibleVerse> {
  const response = await fetch('/api/bible-verse', { cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`Bible verse request failed with status ${response.status}`)
  }

  const data: unknown = await response.json()
  if (!isBibleApiResponse(data) || !data.text.trim()) {
    throw new Error('Bible API returned an invalid verse')
  }

  return data
}

export function addBibleVerseFooter(doc: jsPDF, verse: InvoiceBibleVerse) {
  const pageCount = doc.getNumberOfPages()
  const pageHeight = doc.internal.pageSize.getHeight()
  const footerTop = pageHeight - 29

  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page)
    doc.setDrawColor(180)
    doc.line(14, footerTop, 196, footerTop)

    doc.setFontSize(10)
    const quoteLines = doc.splitTextToSize(`“${verse.text}”`, 182)
    doc.text(quoteLines, 14, footerTop + 4)

    const referenceY = footerTop + 5 + quoteLines.length * 5
    doc.setFontSize(9)
    doc.text(verse.reference, 14, referenceY)

    doc.setFontSize(0.5)
    const licenseCredit = verse.translation_note
      .replace(/ \([^)]*\)/, '')
      .replace('; ', ' · ')
    const attribution = `${verse.translation_name} · ${licenseCredit}`
    doc.textWithLink(attribution, 14, referenceY + 4.5, {
      url: 'https://creativecommons.org/licenses/by/4.0/',
    })
  }
}
