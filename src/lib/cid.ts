import { sha256 } from './crypto'

export enum CIDCodec {
  RAW = 0x55,
  QUANTUM_STATE = 0xd1,
  ORGANISM_DNA = 0xd2,
  ENTANGLEMENT_BOND = 0xd3,
  CONSCIOUSNESS_SNAPSHOT = 0xd4,
  META_INSTRUCTION = 0xd5,
}

export enum MultihashType {
  SHA2_256 = 0x12,
  SHA2_512 = 0x13,
  BLAKE3 = 0x1e,
}

export class CID {
  constructor(
    public version: number,
    public codec: CIDCodec,
    public multihash: Uint8Array
  ) {}

  static async create(
    content: string | object,
    codec: CIDCodec = CIDCodec.RAW
  ): Promise<CID> {
    const bytes =
      typeof content === 'string'
        ? new TextEncoder().encode(content)
        : new TextEncoder().encode(JSON.stringify(content))

    const hash = await sha256(bytes)

    const multihash = new Uint8Array(2 + 32)
    multihash[0] = MultihashType.SHA2_256
    multihash[1] = 32
    multihash.set(hash, 2)

    return new CID(1, codec, multihash)
  }

  toString(): string {
    const bytes = new Uint8Array(1 + 1 + this.multihash.length)
    bytes[0] = this.version
    bytes[1] = this.codec
    bytes.set(this.multihash, 2)

    return 'z' + base58Encode(bytes)
  }

  static fromString(cidString: string): CID {
    if (!cidString.startsWith('z')) {
      throw new Error('Invalid CID format')
    }

    const bytes = base58Decode(cidString.slice(1))
    const version = bytes[0]
    const codec = bytes[1] as CIDCodec
    const multihash = bytes.slice(2)

    return new CID(version, codec, multihash)
  }

  async verify(content: string | object): Promise<boolean> {
    const testCID = await CID.create(content, this.codec)
    return this.toString() === testCID.toString()
  }

  toJSON() {
    return {
      version: this.version,
      codec: this.codec,
      multihash: Array.from(this.multihash),
      cid: this.toString(),
    }
  }
}

const BASE58_ALPHABET =
  '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'

function base58Encode(bytes: Uint8Array): string {
  let num = BigInt(0)
  for (let i = 0; i < bytes.length; i++) {
    num = num * BigInt(256) + BigInt(bytes[i])
  }

  let result = ''
  while (num > 0) {
    const remainder = Number(num % BigInt(58))
    result = BASE58_ALPHABET[remainder] + result
    num = num / BigInt(58)
  }

  for (let i = 0; i < bytes.length && bytes[i] === 0; i++) {
    result = '1' + result
  }

  return result
}

function base58Decode(str: string): Uint8Array {
  let num = BigInt(0)
  for (let i = 0; i < str.length; i++) {
    const digit = BASE58_ALPHABET.indexOf(str[i])
    if (digit < 0) throw new Error('Invalid base58 character')
    num = num * BigInt(58) + BigInt(digit)
  }

  const bytes: number[] = []
  while (num > 0) {
    bytes.unshift(Number(num % BigInt(256)))
    num = num / BigInt(256)
  }

  for (let i = 0; i < str.length && str[i] === '1'; i++) {
    bytes.unshift(0)
  }

  return new Uint8Array(bytes)
}
