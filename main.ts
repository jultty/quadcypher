import OTP from "./cyphers/otp.js";
import Caesar from "./cyphers/caesar.js";
import Vigenere from "./cyphers/vigenere.js";
import Hill from "./cyphers/hill.js";

let d = document
function make(kind:string) { return d.createElement(kind) }
let root = d.getElementById("root")

function makeWithText(element:string, text:string): HTMLElement {
    let newElement = make(element)
    newElement.innerText = text
    return newElement
}

function makeForm(
    headerText:string,
    encrypt:Function,
    decrypt:Function,
    fields: {
        inputLabelText:string,
        inputType?:string, // takes precedence over regex
        inputRegex?:string,
        keyLabelText:string,
        keyInputType?:string, // takes precedence over regex
        keyInputRegex?:string,
        outputLabelText:string,
        outputType?:string, // takes precedence over regex
        outputRegex?:string,
        observations?:string,
    }
) {
    let form = make("form")

    let header = makeWithText("h2", headerText)
    form.append(header)

    let input:any = make("input")
    if (fields.inputType) {
        input.type = fields.inputType
    } else if (fields.inputRegex) {
        input.pattern = fields.inputRegex
    }
    let inputLabel = makeWithText("label", fields.inputLabelText)
    inputLabel.append(input)
    form.append(inputLabel)

    let keyInput:any = make("input")
    if (fields.keyInputType) {
        keyInput.type = fields.keyInputType
    } else if (fields.keyInputRegex) {
        keyInput.pattern = fields.keyInputRegex
    }
    let keyInputLabel = makeWithText("label", fields.keyLabelText)
    keyInputLabel.append(keyInput)
    form.append(keyInputLabel)

    let output:any = make("input")
    if (fields.outputType) {
        output.type = fields.outputType
    } else if (fields.outputRegex) {
        output.pattern = fields.outputRegex
    }
    let outputLabel = makeWithText("label", fields.outputLabelText)
    outputLabel.append(output)
    form.append(outputLabel)

    let encryptButton = makeWithText("button", "Criptografar")

    encryptButton.addEventListener("click", (event:Event) => {
        output.value = encrypt(input.value, keyInput.value)
        event.preventDefault()
    })

    let decryptButton = makeWithText("button", "Descriptografar")

    decryptButton.addEventListener("click", (event:Event) => {
        input.value = decrypt(output.value, keyInput.value)
        event.preventDefault()
    })

    let clearButton = makeWithText("button", "Limpar")
    clearButton.addEventListener("click", (event:Event) => {
        input.value = ""
        output.value = ""
        keyInput.value = ""
        event.preventDefault()
    })

    let observations = makeWithText("p", fields.observations ?? "")

    form.append(observations, encryptButton, decryptButton, clearButton)
    return form
}

let otpForm = makeForm(
    "One Time Pad",
    OTP.encrypt,
    OTP.decrypt,
    {
        inputLabelText: "Número em texto puro",
        keyLabelText: "Chave",
        keyInputType: "number",
        inputType: "number",
        outputLabelText: "Número cifrado",
        outputType: "number",
        observations: "Os valores devem ser números e ter o mesmo tamanho."
    }
)

let caesarForm = makeForm(
    "Cifra de César",
    Caesar.encrypt,
    Caesar.decrypt,
    {
        inputLabelText: "Texto puro",
        inputRegex: "[a-zA-Z ]+",
        keyLabelText: "Chave",
        keyInputType: "number",
        outputLabelText: "Texto cifrado",
        outputRegex: "[a-zA-Z ]+",
    }
)

let vigenereForm = makeForm(
    "Cifra Vigenère",
    Vigenere.encrypt,
    Vigenere.decrypt,
    {
        inputLabelText: "Texto puro",
        inputRegex: "[a-zA-Z]+ [a-zA-Z]+ [a-zA-Z]+ [a-zA-Z ]+",
        keyLabelText: "Chave",
        keyInputRegex: "[a-zA-Z]+",
        outputLabelText: "Texto cifrado",
        observations: "O texto de entrada deve ter pelo menos quatro palavras."
    }
)

let hillForm = makeForm(
    "Cifra de Hill",
    Hill.encrypt,
    Hill.decrypt,
    {
        inputLabelText: "Texto puro",
        inputRegex: "[A-Z]+",
        keyLabelText: "Chave",
        keyInputRegex: "[A-Z]|[A-Z]{4}|[A-Z]{9}|[A-Z]{16}|[A-Z]{25}|[A-Z]{36}",
        outputLabelText: "Texto cifrado",
        observations: "Apenas letras maiúsculas são suportadas. " +
            "O comprimento da chave deve ser um quadrado perfeito " +
            "(1, 4, 9, 16, 25…) e a chave deve representar uma matriz invertível lida da esquerda para a direita, por exemplo, CBFD, que equivale a [2 1; 5 3]."
    }
)

let header = makeWithText("h1", "quadcypher")
let intro = makeWithText(
    "p",
    "Juno Takano (JC3025632) " +
        "Segurança de Sistemas • IFSP Jacareí • 17 de outubro de 2025"
)

root?.append(
    header,
    intro,
    otpForm,
    caesarForm,
    vigenereForm,
    hillForm
)
