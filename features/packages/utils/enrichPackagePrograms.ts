import type { PackageProgram } from '@/models/packages/package'
import type { Program } from '@/models/programs/program'

/**
 * Merges simplified package program entries (`DtoProgramSimplified`: `{ id, icon }`)
 * with full `Program` records returned by `/api/Programs` so client UI can display
 * program names, prices, images, highlights, includes, excludes, and resolved icons.
 */
export function enrichPackagePrograms(
  pkgPrograms: ReadonlyArray<PackageProgram> | undefined,
  allPrograms: ReadonlyArray<Program> | undefined
): PackageProgram[] {
  if (!pkgPrograms || pkgPrograms.length === 0) return []

  const programMap = new Map<number, Program>()
  for (const program of allPrograms ?? []) {
    programMap.set(program.id, program)
  }

  return pkgPrograms.map((item) => {
    const full = programMap.get(item.id)
    if (!full) return item

    return {
      ...full,
      ...item,
      name: item.name || full.name,
      description: item.description || full.description,
      icon: full.icon?.trim() ? full.icon : item.icon,
      timeFrom: item.timeFrom || full.timeFrom,
      price: item.price ?? full.price,
      durationValueMinutes:
        item.durationValueMinutes || full.durationValueMinutes,
      currencyName: item.currencyName || full.currencyName,
      highlights:
        item.highlights && item.highlights.length > 0
          ? item.highlights
          : full.highlights,
      includes:
        item.includes && item.includes.length > 0
          ? item.includes
          : full.includes,
      excludes:
        item.excludes && item.excludes.length > 0
          ? item.excludes
          : full.excludes,
      images:
        item.images && item.images.length > 0
          ? item.images
          : full.images.map((img) => ({
              id: img.id,
              imageUrl: img.imageUrl,
              isPrimary: Boolean(img.isPrimary),
            })),
    }
  })
}
