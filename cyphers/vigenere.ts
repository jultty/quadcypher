export function encrypt(plain: string, key: string): string {

    let result = ""
    let keyIndex = 0
    const normalizedKey = key.toLowerCase()

    for (let i = 0; i < plain.length; i++) {

        const char = plain[i] as string

        if (char >= "a" && char <= "z") {
            const plainCode = char.charCodeAt(0) - 97
            const keyChar = normalizedKey[keyIndex % normalizedKey.length] as string
            const keyCode = keyChar.charCodeAt(0) - 97
            const shifted = (plainCode + keyCode) % 26
            result += String.fromCharCode(shifted + 97)
            keyIndex++
        } else if (char >= "A" && char <= "Z") {
            const plainCode = char.charCodeAt(0) - 65
            const keyChar = normalizedKey[keyIndex % normalizedKey.length] as string
            const keyCode = keyChar.charCodeAt(0) - 97
            const shifted = (plainCode + keyCode) % 26
            result += String.fromCharCode(shifted + 65)
            keyIndex++
        } else if (char == " ") {
            result += char
        }
    }

    return result
}

export function decrypt(cyphertext: string, key: string): string {

    let result = ""
    let keyIndex = 0
    const normalizedKey = key.toLowerCase()

    for (let i = 0; i < cyphertext.length; i++) {

        const char = cyphertext[i] as string

        if (char >= "a" && char <= "z") {
            const cipherCode = char.charCodeAt(0) - 97
            const keyChar = normalizedKey[keyIndex % normalizedKey.length] as string
            const keyCode = keyChar.charCodeAt(0) - 97
            const shifted = (cipherCode - keyCode + 26) % 26
            result += String.fromCharCode(shifted + 97)
            keyIndex++
        } else if (char >= "A" && char <= "Z") {
            const cipherCode = char.charCodeAt(0) - 65
            const keyChar = normalizedKey[keyIndex % normalizedKey.length] as string
            const keyCode = keyChar.charCodeAt(0) - 97
            const shifted = (cipherCode - keyCode + 26) % 26
            result += String.fromCharCode(shifted + 65)
            keyIndex++
        } else if (char == " ") {
            result += char
        }

    }

    return result
}

const pair = { encrypt: encrypt, decrypt: decrypt }
export default pair
