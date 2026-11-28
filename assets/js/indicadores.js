document.addEventListener('DOMContentLoaded', function () {
    const numericInputs = document.querySelectorAll('.mask-decimal');
    numericInputs.forEach(input => {
        input.addEventListener('input', function (e) {
            let value = e.target.value;
            value = value.replace(/[^0-9,]/g, '');
            const parts = value.split(',');
            if (parts.length > 2) {
                value = parts[0] + ',' + parts.slice(1).join('');
            }
            e.target.value = value;
        });
    });
});
