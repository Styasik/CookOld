const cutting_board_position = '0, -5vw';
const bowl_position = '0, 13vw';
const pan_position = '-4.5vw, -26vw';
const boil_position = '1vw, -10vw';

function getCuttingAnimation(particlesColor) 
{
    return [
        {
            element: 'knife-image',
            transform: 'rotate(45deg)',
            duration: 100
        },
        {
            element: 'knife',
            particles: `${particlesColor}`
        },
        {
            element: 'knife-image',
            transform: 'rotate(0deg)',
            duration: 100
        }
    ]
}

const friedChichenAnimation = [
    {
        delay: 2000
    },
    {
        element: 'cucumber',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },
    {
        element: 'knife',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },

    ...getCuttingAnimation('green'),
    ...getCuttingAnimation('green'),
    ...getCuttingAnimation('green'),

    {
        element: 'cucumber',
        srcMany: 'img/cucumber-2.png',
        count: 10,
        duration: 0
    },
    {
        element: 'cucumber',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'cucumber',
        moveTo: 'js-bowl',
        duration: 0
    },
    {
        element: 'chicken',
        transform: `translate(${pan_position})`,
        duration: 1000
    },
        {
        element: 'pan-steam',
        opacity: 0.8,
        duration: 500
    },
    {
        element: 'chicken .good-image',
        src: 'img/fried-chicken-1.png'
    },
    {
        element: 'pan-steam',
        opacity: 0,
        duration: 500
    },
    {
        element: 'chicken',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'chicken',
        moveTo: 'js-bowl'
    }


]

const friedSteakAnimation = [
    {
        delay: 2000
    },
    {
        element: 'potato',
        transform: `translate(${pan_position})`,
        duration: 1000
    },
    {
        element: 'pan-steam',
        opacity: 0.8,
        duration: 500
    },
    {
        element: 'potato .good-image',
        src: 'img/fried-potato-1.png'
    },
    {
        element: 'pan-steam',
        opacity: 0,
        duration: 500
    },
    {
        element: 'potato',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'potato',
        moveTo: 'js-bowl'
    },
    {
        element: 'steak',
        transform: `translate(${pan_position})`,
        duration: 1000
    },
        {
        element: 'pan-steam',
        opacity: 0.8,
        duration: 500
    },
    {
        element: 'steak .good-image',
        src: 'img/fried-steak-1.png'
    },
    {
        element: 'pan-steam',
        opacity: 0,
        duration: 500
    },
    {
        element: 'steak',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'steak',
        moveTo: 'js-bowl'
    }
]

const saladAnimation = [
    {
        delay: 2000
    },
    {
        element: 'tomato',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },
    {
        element: 'knife',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },

    ...getCuttingAnimation('red'),
    ...getCuttingAnimation('red'),
    ...getCuttingAnimation('red'),

    {
        element: 'tomato',
        srcMany: 'img/tomato-2.png',
        count: 10,
        duration: 0
    },
    {
        delay: 100
    },
    {
        element: 'tomato',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'tomato',
        moveTo: 'js-bowl',
        duration: 0
    },
    {
        element: 'cucumber',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },
    
    ...getCuttingAnimation('green'),
    ...getCuttingAnimation('green'),
    ...getCuttingAnimation('green'),

    {
        element: 'cucumber',
        srcMany: 'img/cucumber-2.png',
        count: 10,
        duration: 0
    },
    {
        delay: 100
    },
    {
        element: 'cucumber',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'cucumber',
        moveTo: 'js-bowl',
        duration: 0
    },
    {
        element: 'carrot',
        transform: `translate(${cutting_board_position})`,
        duration: 1000
    },
    
    ...getCuttingAnimation('orange'),
    ...getCuttingAnimation('orange'),
    ...getCuttingAnimation('orange'),

    {
        element: 'carrot',
        srcMany: 'img/carrot-2.png',
        count: 10,
        duration: 0
    },
    {
        delay: 100
    },
    {
        element: 'carrot',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'carrot',
        moveTo: 'js-bowl',
    },
    {
        delay: 1000
    }
];

const friedEggAnimation = [
    {
        delay: 2000
    },
    {
        element: 'egg',
        transform: `translate(${pan_position})`,
        duration: 1000
    },
    {
        element: 'knife',
        transform: `translate(${pan_position})`,
        duration: 1000
    },

    ...getCuttingAnimation('white'),

    {
        element: 'egg .good-image',
        src: 'img/egg-2.png',
        duration: 0
    },
    {
        element: 'egg .good-image',
        transform: `scale(2)`,
        duration: 0
    },
    {
        element: 'eggshell',
        opacity: 1,
        duration: 0
    },
    {
        element: 'eggshell',
        transform: `translateY(40px)`,
        duration: 100
    },
    {
        element: 'eggshell',
        opacity: 0,
        duration: 200
    },
    {
        element: 'knife',
        transform: `translate(-40vw, -5vh)`,
        duration: 1000
    },
    {
        element: 'pan-steam',
        opacity: 0.8,
        duration: 500
    },
    {
        element: 'egg .good-image',
        src: 'img/fried-egg-2.png'
    },
    {
        element: 'pan-steam',
        opacity: 0,
        duration: 500
    },
    {
        element: 'egg',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'egg',
        moveTo: 'js-bowl'
    },
    {
        element: 'bacon',
        transform: `translate(${pan_position})`,
        duration: 1000
    },
    {
        element: 'pan-steam',
        opacity: 0.8,
        duration: 500
    },
    {
        element: 'pan-steam',
        opacity: 0,
        duration: 500
    },
    {
        element: 'bacon img',
        src: 'img/fried-bacon.png'
    },
    {
        delay: 500
    },
    {
        element: 'bacon',
        transform: `translate(${bowl_position})`,
        duration: 1000
    },
    {
        element: 'bacon',
        moveTo: 'js-bowl'
    },
    {
        delay: 1000
    }
]

const animations =
    [
        saladAnimation,
        friedEggAnimation,
        friedSteakAnimation,
        friedChichenAnimation
    ]

function shuffleAnimations()
{
    let currentIndex = animations.length;
    while (currentIndex !== 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [animations[currentIndex], animations[randomIndex]] = [animations[randomIndex], animations[currentIndex]];
    }
}