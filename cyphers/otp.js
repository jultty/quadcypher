"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encrypt = encrypt;
exports.decrypt = decrypt;
function toBinary(input) {
    var current = input;
    var binary = [];
    console.log("[toBinary] Converting from: " + current);
    while (current > 0) {
        console.log("[toBinary] current = " + current);
        binary.push(current % 2);
        current = Math.trunc(current / 2);
    }
    var binary_final = binary.reverse().join("");
    console.log("[toDecimal] Converted to " + binary_final);
    return binary_final;
}
function toDecimal(input) {
    var digits = input.split("").map(Number);
    var decimal = 0;
    console.log("[toDecimal] Converting from: " + digits);
    digits.reverse().forEach(function (v, i) {
        decimal += v * Math.pow(2, i);
    });
    console.log("[toDecimal] Converted to " + decimal);
    return decimal;
}
function xor(messageBinary, keyString) {
    var key = parseInt(keyString);
    var message = toDecimal(messageBinary);
    if (key < message)
        return "";
    console.log("[xor] Converting to binary");
    var keyBinary = toBinary(key);
    var messageBinaryPlaces = String(messageBinary).split("").map(Number);
    var keyBinaryPlaces = String(keyBinary).split("").map(Number);
    var ciphertext = [];
    messageBinaryPlaces.forEach(function (v, i) {
        if (keyBinaryPlaces[i] != undefined) {
            var k = keyBinaryPlaces[i];
            ciphertext.push(v ^ k);
        }
        else {
            throw new Error("Key should never be undefined");
        }
    });
    return ciphertext.map(String).join("");
}
function encrypt(plain, key) {
    var plainBinary = toBinary(parseInt(plain));
    return xor(plainBinary, key);
}
function decrypt(cyphertext, key) {
    console.log("[decrypt] cyphertext = " + cyphertext);
    var binary = xor(cyphertext, key);
    console.log("[decrypt] binary = " + binary);
    return toDecimal(binary).toString();
}
var pair = { encrypt: encrypt, decrypt: decrypt };
exports.default = pair;
