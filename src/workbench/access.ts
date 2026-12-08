import { sha256 } from '@noble/hashes/sha256'
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils'
import type { TrainingProject } from './projects'

export function verifyAccessCode(entered: string, project: TrainingProject) {
  if (project.status !== 'ready') return false
  return !project.accessDigest || bytesToHex(sha256(utf8ToBytes(entered))) === project.accessDigest
}
