export function encrypt(plain: string, key: string): string {

    const shift = parseInt(key, 10)
    let result = ""

    for (let i = 0; i < plain.length; i++) {

        const char = plain[i] as string

        if (char >= "a" && char <= "z") {
            const code = char.charCodeAt(0) - 97
            const shifted = (code + shift) % 26
            result += String.fromCharCode(shifted + 97)
        } else if (char >= "A" && char <= "Z") {
            const code = char.charCodeAt(0) - 65
            const shifted = (code + shift) % 26
            result += String.fromCharCode(shifted + 65)
        } else {
            result += char
        }
    }

    return result
}

export function decrypt(cyphertext: string, key: string): string {

    const shift = parseInt(key, 10)
    let result = ""

    for (let i = 0; i < cyphertext.length; i++) {
        const char = cyphertext[i] as string
        if (char >= "a" && char <= "z") {
            const code = char.charCodeAt(0) - 97
            const shifted = (code - shift + 26) % 26
            result += String.fromCharCode(shifted + 97)
        } else if (char >= "A" && char <= "Z") {
            const code = char.charCodeAt(0) - 65
            const shifted = (code - shift + 26) % 26
            result += String.fromCharCode(shifted + 65)
        } else {
            result += char
        }
    }

    return result
}

const pair = { encrypt: encrypt, decrypt: decrypt }
export default pair
