const form = document.querySelector(".form");
form.addEventListener("submit", (event) => {

    // Предотвращает действие браузера по умолчанию. В данном случае — отправку формы
    // https://learn.javascript.ru/default-browser-action
    event.preventDefault();

    // Здесь твой код 

    const name = document.querySelector('#name').value;
    const surname = document.querySelector('#secondName').value;
    const email = document.querySelector('#email').value;
    const phone = document.querySelector('#phone').value;
    const checkbox = document.querySelector('#agree').checked;



    fetch(`https://polinashneider.space/user`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer: Tatsiana-Drozd'
            },
            body: JSON.stringify({
                name,
                secondName,
                phone,
                email,
                agree
            }),
        })
        .then((result) => {
            result.json()
        })
        .then((data) => {
            alert('Данные успешно отправлены');
        })
        .catch((error) => {
            alert('Что-то пошло не так:( Попробуй еще раз')
        })

});