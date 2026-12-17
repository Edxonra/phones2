import { NextResponse } from 'next/server'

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

export async function GET() {
  const reference = verseReferences[Math.floor(Math.random() * verseReferences.length)]
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)

  try {
    const url = new URL(`https://bible-api.com/${encodeURIComponent(reference)}`)
    url.searchParams.set('translation', 'bes')
    const response = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 86400 },
    })

    if (!response.ok) {
      throw new Error(`Bible API request failed with status ${response.status}`)
    }

    return NextResponse.json(await response.json(), {
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch (error) {
    console.error('Error fetching Bible verse:', error)
    return NextResponse.json(
      { error: 'No se pudo cargar la cita bíblica' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    )
  } finally {
    clearTimeout(timeout)
  }
}
