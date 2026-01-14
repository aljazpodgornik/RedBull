const primaryPicker = document.getElementById('colorpicker1');
const secondaryPicker = document.getElementById('colorpicker2');

primaryPicker.addEventListener('input', e => {
    document.querySelectorAll('.primary-fill').forEach(el => {
        el.setAttribute('fill', e.target.value);
    });
});

secondaryPicker.addEventListener('input', e => {
    document.querySelectorAll('.secondary-fill').forEach(el => {
        el.setAttribute('fill', e.target.value);
    });
});
