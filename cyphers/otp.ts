function toBinary(input:number): string {

    let current = input
    let binary = []

    console.log("[toBinary] Converting from: " + current)

    while (current > 0) {
        console.log("[toBinary] current = " + current)
        binary.push(current % 2)
        current = Math.trunc(current / 2)
    }

    let binary_final = binary.reverse().join("")

    console.log("[toDecimal] Converted to " + binary_final)
    return binary_final
}

function toDecimal(input:string): number {

    let digits = input.split("").map(Number)
    let decimal = 0

    console.log("[toDecimal] Converting from: " + digits)
    digits.reverse().forEach((v, i) => {
        decimal += v * Math.pow(2, i)
    })

    console.log("[toDecimal] Converted to " + decimal)
    return decimal
}

function xor(messageBinary: string, keyString: string): string {
    const key = parseInt(keyString)
    const message = toDecimal(messageBinary)
    if (key < message) return ""

    console.log("[xor] Converting to binary")
    let keyBinary = toBinary(key)
    let messageBinaryPlaces = String(messageBinary).split("").map(Number)
    let keyBinaryPlaces = String(keyBinary).split("").map(Number)
    let ciphertext: number[] = []

    messageBinaryPlaces.forEach((v, i) => {
        if (keyBinaryPlaces[i] != undefined) {
            let k = keyBinaryPlaces[i]
            ciphertext.push(v ^ k)
        } else {
            throw new Error("Key should never be undefined")
        }
    })

    return ciphertext.map(String).join("")
}

export function encrypt(plain: string, key: string): string {
    let plainBinary = toBinary(parseInt(plain))
    return xor(plainBinary, key)
}

export function decrypt(cyphertext: string, key: string): string {
    console.log("[decrypt] cyphertext = " + cyphertext)
    let binary = xor(cyphertext, key)
    console.log("[decrypt] binary = " + binary)
    return toDecimal(binary).toString()
}

const pair = { encrypt: encrypt, decrypt: decrypt }
export default pair
