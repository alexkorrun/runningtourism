
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('id_phone');

    if (!phoneInput) return;

    const formatPhone = (value) => {
        let digits = value.replace(/\D/g, '');

        if (digits.startsWith('7') || digits.startsWith('8')) {
            digits = digits.slice(1);
        }

        digits = digits.slice(0, 10);

        let result = '+7';

        if (digits.length > 0) {
            result += `(${digits.slice(0, 3)}`;
        }

        if (digits.length >= 3) {
            result += ')';
        }

        if (digits.length > 3) {
            result += ` ${digits.slice(3, 6)}`;
        }

        if (digits.length > 6) {
            result += `-${digits.slice(6, 8)}`;
        }

        if (digits.length > 8) {
            result += `-${digits.slice(8, 10)}`;
        }

        return result;
    };

    const getDigitCount = (value) => {
        let digits = value.replace(/\D/g, '');

        if (digits.startsWith('7') || digits.startsWith('8')) {
            digits = digits.slice(1);
        }

        return digits.length;
    };

    const setCursorPosition = (input, digitCount) => {
        if (digitCount === 0) {
            input.setSelectionRange(2, 2);
            return;
        }

        let count = 0;

        for (let i = 2; i < input.value.length; i++) {
            if (/\d/.test(input.value[i])) {
                count++;

                if (count === digitCount) {
                    input.setSelectionRange(i + 1, i + 1);
                    return;
                }
            }
        }

        input.setSelectionRange(input.value.length, input.value.length);
    };

    phoneInput.addEventListener('focus', () => {
        if (!phoneInput.value) {
            phoneInput.value = '+7';
        }
    });

    phoneInput.addEventListener('input', () => {
        const cursor = phoneInput.selectionStart;
        const digitCount = getDigitCount(
            phoneInput.value.slice(0, cursor)
        );

        phoneInput.value = formatPhone(phoneInput.value);

        setCursorPosition(phoneInput, digitCount);
    });

    phoneInput.addEventListener('keydown', (event) => {
        if (
            (event.key === 'Backspace' || event.key === 'Delete') &&
            phoneInput.selectionStart <= 2 &&
            phoneInput.selectionEnd <= 2
        ) {
            event.preventDefault();
        }
    });

    phoneInput.value = phoneInput.value
        ? formatPhone(phoneInput.value)
        : '+7';
});
