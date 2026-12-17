console.log('a');

// ローディング画面
const loadingScreen = document.querySelector('#loading-screen');

window.addEventListener('load', () => {
    loadingScreen.animate(
        [
            {
                opacity: 1,
                offset: .8
            },
            {
                opacity: 0,
                offset: 1
            },
        ],
        {
            duration: 1500,
            easing: 'ease',
            fill: 'forwards',
        }
    );
});

// 
const gnavItems = document.querySelectorAll('.gnav-list li');
// gnavItems.addEventListener('mouseover', () => {
gnavItems.forEach((gnavItem,index) => {
    console.log(`${gnavItem}番のリスト`);
});
// });
// gnavItems.forEach((gnavItem) =>{

//     console.log(gnavItem);
//     gnavItem.animate(
//         {
//             color:['#A296AF']
//         },
//         {
//             duration: 1000,
//             easing: 'ease',
//             fill: 'forwards',
//         }
//     );
// });
// });

// 文字ふわっと
const Title = document.querySelectorAll('.title');

const showTitle = (entries, observer) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting) {
            entry.target.animate(
                {
                    opacity: [0, 1],
                    transform: ['translateY(20px)', 'translateY(0)']
                },
                {
                    duration: 800,
                    easing: 'ease-out',
                    fill: 'forwards'
                }
            );
            observer.unobserve(entry.target);
        }
    });
};

const titleObserver = new IntersectionObserver(showTitle, {
    rootMargin: '0px 0px -150px 0px'
});

Title.forEach((title) => {
    titleObserver.observe(title);
});

// 画像がふわっと
const items = document.querySelectorAll('.works-img');

const showItems = (entries, observe) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting) {
            entry.target.animate(
                {
                    opacity: [0, 1],
                    transform: ['translateY(20px)', 'translateY(0)']
                },
                {
                    duration: 800,
                    easing: 'ease-out',
                    fill: 'forwards'
                }
            );
            observer.unobserve(entry.target);
        }
    });
};

const itemsObserver = new IntersectionObserver(showItems, {
    rootMargin: '0px 0px -150px 0px'
});

items.forEach((item) => {
    itemsObserver.observe(item);
});

// TOPボタン
const topBtn = document.querySelector('#to-top-btn');
let isShown = false;

window.addEventListener('scroll', () => {
    if(window.scrollY > 300 && !isShown) {
        isShown = true;
        topBtn.style.pointerEvents = 'auto';
        topBtn.animate(
            {
                opacity: [0, 1],
                transform: ['translateY(20px)', 'translateY(0)']
            },
            {
                duration: 300,
                easing: 'ease-out',
                fill: 'forwards'
            }
        );
    } else if (window.scrollY <= 300 && isShown) {
        isShown = false;
        topBtn.style.pointerEvents = 'none';
        topBtn.animate(
            {
                opacity: [1, 0],
                transform: ['translateY(0)', 'translateY(20px)']
            },
            {
                duration: 300,
                easing: 'ease-in',
                fill: 'forwards'
            }
        );
    }
});

topBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});