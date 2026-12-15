// Reads PUBLIC allowance records from Supabase (read-only, protected by RLS).
// Only records that an administrator marked public AND that have a source and a verification date
// are ever returned by the database to visitors.

export interface AllowanceRecord {
  id: string;
  name: string;
  abbreviation?: string;
  level: string;
  sector?: string;
  eligibility: string;
  gradeLevelInfo?: string;
  approvedAmount?: number;
  amountText?: string;
  currency: string;
  effectiveDate?: string;
  paymentPeriod?: string;
  status: string;
  sourceOrganisation?: string;
  sourceUrl?: string;
  sourceTitle?: string;
  announcementDate?: string;
  verificationDate?: string;
  notes?: string;
  updatedAt?: string;
}

const SELECT = [
  'id', 'name', 'abbreviation', 'government_level', 'sector', 'eligibility', 'grade_level_info',
  'approved_amount', 'amount_text', 'currency', 'effective_date', 'payment_period',
  'implementation_status', 'source_organisation', 'source_url', 'announcement_date',
  'verification_date', 'notes', 'updated_at', 'government_sources(title,organisation,url)',
].join(',');

const TTL_MS = 30_000;
let cache: { at: number; data: AllowanceRecord[] } | null = null;

export function mapAllowance(r: any): AllowanceRecord | null {
  if (!r || !r.id || !r.name) return null;
  const src = r.government_sources ?? null;
  return {
    id: r.id,
    name: r.name,
    abbreviation: r.abbreviation || undefined,
    level: r.government_level,
    sector: r.sector || undefined,
    eligibility: r.eligibility ?? '',
    gradeLevelInfo: r.grade_level_info || undefined,
    approvedAmount: r.approved_amount != null ? Number(r.approved_amount) : undefined,
    amountText: r.amount_text || undefined,
    currency: r.currency || 'NGN',
    effectiveDate: r.effective_date || undefined,
    paymentPeriod: r.payment_period || undefined,
    status: r.implementation_status,
    sourceOrganisation: r.source_organisation || src?.organisation || undefined,
    sourceUrl: r.source_url || src?.url || undefined,
    sourceTitle: src?.title || undefined,
    announcementDate: r.announcement_date || undefined,
    verificationDate: r.verification_date || undefined,
    notes: r.notes || undefined,
    updatedAt: r.updated_at || undefined,
  };
}

export async function fetchPublicAllowances(
  url: string,
  key: string,
  fetchImpl: typeof fetch = fetch,
): Promise<AllowanceRecord[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;
  try {
    const endpoint =
      `${url}/rest/v1/allowance_records?select=${encodeURIComponent(SELECT)}` +
      `&is_public=eq.true&order=name.asc&limit=500`;
    const res = await fetchImpl(endpoint, {
      headers: { apikey: key, Accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
    const rows = (await res.json()) as any[];
    const data = rows.map(mapAllowance).filter((a): a is AllowanceRecord => a !== null);
    cache = { at: Date.now(), data };
    return data;
  } catch (e) {
    console.warn('Could not read allowance records:', (e as Error).message);
    return cache?.data ?? [];
  }
}
