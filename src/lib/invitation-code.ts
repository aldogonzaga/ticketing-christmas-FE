const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function randomCode(): string {
  let code = "";

  while (code.length < 5) {
    const byte = crypto.getRandomValues(new Uint8Array(1))[0];

    // 252 adalah kelipatan 36, sehingga pemilihan karakter tidak bias.
    if (byte < 252) {
      code += ALPHABET[byte % ALPHABET.length];
    }
  }

  return code;
}

export function generateInvitationCode(existingCodes: Iterable<string>): string {
  const used = new Set(
    Array.from(existingCodes, (code) => code.toUpperCase()),
  );

  for (let attempt = 0; attempt < 100; attempt++) {
    const code = randomCode();
    if (!used.has(code)) return code;
  }

  throw new Error("Gagal membuat kode undangan unik.");
}