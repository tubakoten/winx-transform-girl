document.addEventListener('DOMContentLoaded', () => {
    // Kartı seç
    const card = document.querySelector('.card');
    
    // Tıklayınca 'transformed' sınıfını ekle/çıkar
    card.addEventListener('click', () => {
        card.classList.toggle('transformed');
    });
});