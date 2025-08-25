// Telegram Bot Config
const BOT_TOKEN = '7158887428:AAH7j-uUFJKV2xqGci6hUaMm3ycznVQ6Q1I';
const CHAT_ID = '7158887428'; // Ваш ID (або інший, куди слати)

// Відкриття форми замовлення
document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function () {
        if (this.disabled) return;

        const productName = this.dataset.name;
        const productPrice = this.dataset.price;

        document.getElementById('productName').textContent = `${productName} — ${productPrice} грн`;
        document.getElementById('productInfo').value = `${productName} (${productPrice} грн)`;

        document.getElementById('orderForm').style.display = 'block';
        document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
    });
});

// Скасування замовлення
document.getElementById('cancelBtn').addEventListener('click', function () {
    document.getElementById('orderForm').style.display = 'none';
    document.getElementById('checkoutForm').reset();
});

// Відправка форми
document.getElementById('checkoutForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const name = formData.get('fullName');
    const phone = formData.get('phone');
    const npOffice = formData.get('npOffice');
    const product = formData.get('product');

    const message = `
📦 <b>Нове замовлення!</b>
    
🛒 Товар: ${product}
👤 ПІБ: ${name}
📞 Телефон: ${phone}
📬 Відділення: ${npOffice}
    `.trim();

    try {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'HTML',
            }),
        });

        // Показ успіху
        document.getElementById('orderForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        document.getElementById('checkoutForm').reset();

        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'none';
        }, 5000);

    } catch (error) {
        alert('Помилка відправки. Спробуйте пізніше.');
        console.error('Telegram send error:', error);
    }
});