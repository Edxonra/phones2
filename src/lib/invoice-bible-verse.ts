import type { jsPDF } from 'jspdf'

const verseReferences = [
  'Mateo 5:16',
  'Mateo 6:34',
  'Juan 14:27',
  'Juan 15:12',
  'Romanos 8:28',
  'Romanos 12:12',
  '1 Corintios 13:4',
  '1 Corintios 16:14',
  '2 Corintios 9:8',
  'Gálatas 6:9',
  'Efesios 4:32',
  'Filipenses 4:13',
  'Filipenses 4:6',
  'Colosenses 3:23',
  '1 Tesalonicenses 5:16',
  '2 Timoteo 1:7',
  'Hebreos 11:1',
  'Santiago 1:5',
  '1 Pedro 5:7',
  '1 Juan 4:19',
]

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
  const reference = verseReferences[Math.floor(Math.random() * verseReferences.length)]
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5000)

  try {
    const url = new URL(`https://bible-api.com/${encodeURIComponent(reference)}`)
    url.searchParams.set('translation', 'bes')
    const response = await fetch(url, { signal: controller.signal, cache: 'no-store' })

    if (!response.ok) {
      throw new Error(`Bible API request failed with status ${response.status}`)
    }

    const data: unknown = await response.json()
    if (!isBibleApiResponse(data) || !data.text.trim()) {
      throw new Error('Bible API returned an invalid verse')
    }

    return data
  } finally {
    clearTimeout(timeout)
  }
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
