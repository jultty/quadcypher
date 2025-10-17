function createKeyMatrix(key: string): number[][] {
    const keyLength = key.length
    const matrixSize = Math.sqrt(keyLength)

    if (!Number.isInteger(matrixSize)) {
        throw new Error("Key length must be a perfect square")
    }

    const matrix: number[][] = []
    for (let row = 0; row < matrixSize; row++) {
        matrix[row] = []
        for (let col = 0; col < matrixSize; col++) {
            const charIndex = row * matrixSize + col
            if (charIndex < keyLength) {
                const char = key[charIndex]
                if (char) {
                    matrix[row]![col] = char.toUpperCase().charCodeAt(0) - 65
                }
            }
        }
    }

    return matrix
}

function textToNumbers(text: string): number[] {
    return text.toUpperCase().split("").map(char => char.charCodeAt(0) - 65)
}

function multiplyMatrixVector(matrix: number[][], vector: number[]): number[] {
    const result: number[] = []
    const matrixSize = matrix.length

    // Process vector in blocks of matrixSize
    for (let i = 0; i < vector.length; i += matrixSize) {
        const block = vector.slice(i, i + matrixSize)
        
        // For each row in the matrix, compute the dot product with the block
        for (let row = 0; row < matrixSize; row++) {
            let sum = 0
            for (let col = 0; col < matrixSize; col++) {
                sum += (matrix[row]![col] || 0) * (block[col] || 0)
            }
            result.push(((sum % 26) + 26) % 26) // Ensure positive result
        }
    }

    return result
}

function numbersToText(numbers: number[]): string {
    return numbers.map(num => String.fromCharCode(num + 65)).join("")
}

export function encrypt(plain: string, key: string): string {
    const keyMatrix = createKeyMatrix(key)
    const plaintextNumbers = textToNumbers(plain)
    const encryptedNumbers = multiplyMatrixVector(keyMatrix, plaintextNumbers)
    return numbersToText(encryptedNumbers)
}

function gcd(a: number, b: number): number {
    while (b !== 0) {
        const temp = b
        b = a % b
        a = temp
    }
    return a
}

function modInverse(a: number, m: number): number {
    // Ensure a is positive and within range
    a = ((a % m) + m) % m
    
    // Check if inverse exists (gcd must be 1)
    if (gcd(a, m) !== 1) {
        throw new Error("Matrix is not invertible")
    }
    
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x
        }
    }
    throw new Error("Matrix is not invertible")
}

function determinant(matrix: number[][]): number {
    const n = matrix.length
    if (n === 2 && matrix[0] && matrix[1]) {
        const a = matrix[0][0] || 0
        const b = matrix[0][1] || 0
        const c = matrix[1][0] || 0
        const d = matrix[1][1] || 0
        let det = (a * d - b * c) % 26
        if (det < 0) det += 26
        return det
    }
    throw new Error("Only 2x2 matrix inversion supported")
}

function inverseMatrix(matrix: number[][]): number[][] {
    const det = determinant(matrix)
    const detInverse = modInverse(det, 26)

    if (matrix.length === 2 && matrix[0] && matrix[1]) {
        const a = matrix[0][0] || 0
        const b = matrix[0][1] || 0
        const c = matrix[1][0] || 0
        const d = matrix[1][1] || 0

        return [
            [(d * detInverse) % 26, ((-b * detInverse) + 26) % 26],
            [((-c * detInverse) + 26) % 26, (a * detInverse) % 26]
        ]
    }

    throw new Error("Apenas matrizes 2x2 são suportadas")
}

export function decrypt(cyphertext: string, key: string): string {
    const keyMatrix = createKeyMatrix(key)
    const inverseKeyMatrix = inverseMatrix(keyMatrix)
    const ciphertextNumbers = textToNumbers(cyphertext)
    const decryptedNumbers = multiplyMatrixVector(
        inverseKeyMatrix,
        ciphertextNumbers
    )
    return numbersToText(decryptedNumbers)
}

const pair = { encrypt: encrypt, decrypt: decrypt }
export default pair
