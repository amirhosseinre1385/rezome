const Num = [
    {
        id: 1,
        number: 2
    },
    {
        id: 2,
        number: 8
    },
    {
        id: 3,
        number: 9
    },
    {
        id: 4,
        number: 4
    },
    {
        id: 5,
        number: 6
    },
    {
        id: 6,
        number: 9
    }
]

const items = () => {
    const productDiv = document.querySelector('.center');
    productDiv.innerHTML = ''

    Num.forEach((item) => {
        productDiv.innerHTML = Num.map(item =>
            `
        <div class="middle">
            <div class="box">${item.number}</div>
        </div>
        `).join('');
    })
}

items()


let time = 15;
const timerEl = document.getElementById("timer")
const countdown = setInterval(() => {
    time--;
    timerEl.textContent = time;

    if (time === 0) {
        clearInterval(countdown);
        alert('با موفقیت وارد شدید')
        window.location.href = "../../index.html";
    }
}, 1500);