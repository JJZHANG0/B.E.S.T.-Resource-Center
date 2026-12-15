// Read the passphrase from stdin. Keep the source HTML outside the public repository.
import {readFile, mkdir, writeFile} from 'node:fs/promises'
import {createCipheriv, pbkdf2Sync, randomBytes} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {createInterface} from 'node:readline/promises'

if (!process.argv[2]) throw new Error('Provide the local presentation HTML path')
const source = await readFile(process.argv[2])
if (!/<!doctype html>/i.test(source.toString('utf8', 0, 128))) throw new Error('Expected an HTML presentation')
const input = createInterface({input: process.stdin, terminal: false})
const password = await input.question('')
input.close()
if (!password) throw new Error('Empty passphrase')

const salt = randomBytes(16)
const iv = randomBytes(12)
const key = pbkdf2Sync(password, salt, 1200000, 32, 'sha256')
const cipher = createCipheriv('aes-256-gcm', key, iv)
const payload = Buffer.concat([salt, iv, cipher.update(gzipSync(source, {level: 9})), cipher.final(), cipher.getAuthTag()])
key.fill(0)
const dir = new URL('../public/assets/annual/', import.meta.url)
await mkdir(dir, {recursive: true})
// A classic script also loads in the file:// build. Nothing is put on window.
await writeFile(new URL('plan-2027.js', dir),
  'document.currentScript.dataset.payload="' + payload.toString('base64') + '";\n')
