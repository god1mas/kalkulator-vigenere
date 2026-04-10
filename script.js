const encryptModeBtn = document.getElementById('encryptMode');
    const decryptModeBtn = document.getElementById('decryptMode');
    const processBtn = document.getElementById('processBtn');
    const copyBtn = document.getElementById('copyBtn');
    const clearBtn = document.getElementById('clearBtn');
    const inputText = document.getElementById('inputText');
    const keyInput = document.getElementById('keyInput');
    const outputText = document.getElementById('outputText');
    const statusMessage = document.getElementById('statusMessage');

    let mode = 'encrypt';

    function setMode(newMode) {
      mode = newMode;
      const isEncrypt = newMode === 'encrypt';
      encryptModeBtn.classList.toggle('active', isEncrypt);
      decryptModeBtn.classList.toggle('active', !isEncrypt);
      processBtn.textContent = isEncrypt ? 'Proses Enkripsi' : 'Proses Dekripsi';
      clearStatus();
    }

    function clearStatus() {
      statusMessage.textContent = '';
      statusMessage.className = 'status';
    }

    function showStatus(message, type = 'success') {
      statusMessage.textContent = message;
      statusMessage.className = `status ${type}`;
    }

    function normalizeKey(key) {
      return key.replace(/[^a-zA-Z]/g, '').toUpperCase();
    }

    function vigenereCipher(text, key, encrypt = true) {
      const cleanKey = normalizeKey(key);
      if (!cleanKey.length) return null;

      let result = '';
      let keyIndex = 0;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const code = text.charCodeAt(i);

        if (code >= 65 && code <= 90) {
          const shift = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 65;
          const base = 65;
          const value = code - base;
          const newChar = encrypt
            ? (value + shift) % 26
            : (value - shift + 26) % 26;
          result += String.fromCharCode(newChar + base);
          keyIndex++;
        } else if (code >= 97 && code <= 122) {
          const shift = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 65;
          const base = 97;
          const value = code - base;
          const newChar = encrypt
            ? (value + shift) % 26
            : (value - shift + 26) % 26;
          result += String.fromCharCode(newChar + base);
          keyIndex++;
        } else {
          result += char;
        }
      }

      return result;
    }

    function processText() {
      const text = inputText.value.trim();
      const key = keyInput.value.trim();

      clearStatus();

      if (!text) {
        outputText.textContent = 'Silakan masukkan teks terlebih dahulu.';
        showStatus('Teks input masih kosong.', 'error');
        return;
      }

      if (!normalizeKey(key)) {
        outputText.textContent = 'Silakan masukkan kata kunci yang valid (huruf saja).';
        showStatus('Kata kunci tidak valid.', 'error');
        return;
      }

      const result = vigenereCipher(text, key, mode === 'encrypt');
      outputText.textContent = result;
      showStatus(mode === 'encrypt' ? 'Enkripsi berhasil.' : 'Dekripsi berhasil.', 'success');
    }

    async function copyResult() {
      const text = outputText.textContent;
      if (!text || text === 'Hasil konversi akan muncul di sini.') {
        showStatus('Belum ada hasil yang bisa disalin.', 'error');
        return;
      }

      try {
        await navigator.clipboard.writeText(text);
        showStatus('Hasil berhasil disalin ke clipboard.', 'success');
      } catch (error) {
        showStatus('Gagal menyalin hasil.', 'error');
      }
    }

    function clearAll() {
      inputText.value = '';
      keyInput.value = '';
      outputText.textContent = 'Hasil konversi akan muncul di sini.';
      clearStatus();
    }

    encryptModeBtn.addEventListener('click', () => setMode('encrypt'));
    decryptModeBtn.addEventListener('click', () => setMode('decrypt'));
    processBtn.addEventListener('click', processText);
    copyBtn.addEventListener('click', copyResult);
    clearBtn.addEventListener('click', clearAll);

    keyInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') processText();
    });