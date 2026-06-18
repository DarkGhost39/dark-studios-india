import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

function isAuthenticated(): boolean {
  const cookieStore = cookies()
  return cookieStore.get('admin_session')?.value === 'authenticated'
}

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('site_config')
    .select('*')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const config: Record<string, string> = {}
  data?.forEach((item: { key: string; value: string }) => {
    config[item.key] = item.value
  })

  return NextResponse.json({ data: config })
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()

    const updates = Object.entries(body).map(([key, value]) => ({
      key,
      value: value as string,
    }))

    for (const update of updates) {
      const { error } = await supabaseAdmin
        .from('site_config')
        .upsert({ key: update.key, value: update.value })

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
