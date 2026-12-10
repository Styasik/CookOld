function getRandomNumber(min, max) {
  return Math.random() * (max - min) + min;
}

function getBowlPositionByAnimationIndex(index) {
    if (index >= 2)
        index++;

    return `${-40 + 20 * index}vw, -10vw`;
}

document.querySelector('.start-animation-button').addEventListener('click', startTryingClicked)
function startTryingClicked(event)
{
    const button = event.currentTarget;
    const buttonText = button.textContent
    if (buttonText.trim() == "Start Animation")
    {
        const tryButton = document.querySelector('.try-button');
        tryButton.style.display = 'none';
        button.textContent = "Reset";
        document.querySelector('.panel').style.backgroundColor = 'transparent';
        startAnimations();
    }
    else
    {
        window.location.href = 'index.html'
    }
}

const AnimationsToPlay = 4;
let animationIndex = 0;
async function startAnimations()
{
    
    shuffleAnimations();
    while (animationIndex < AnimationsToPlay) {
        
        const animation = animations[animationIndex];
        await startAnimation(animation);
        await moveBowlToShowcase();

        document.querySelector('.table').innerHTML = tableDefaultHtml
        animationIndex++;
    }
}

let tableDefaultHtml = '';
async function startAnimation(animation) {
    tableDefaultHtml = document.querySelector('.table').innerHTML;
    for (const step of animation) {
        const object = document.querySelector(`.${step.element}`);

        if (step.moveTo) {
            const targetParent = document.querySelector(`.${step.moveTo}`);
            
            const elements = document.querySelectorAll(`.${step.element} img`);

            elements.forEach((value) => {
                targetParent.appendChild(value);
                value.classList.add("inside");
            })
            continue;
        }

        if (step.src) {
            object.src = step.src;
            continue;
        }

        if (step.srcMany) {
            const last_image = document.querySelector(`.${step.element} img`);

            for (let i = 0; i < step.count; i++)
            {
                const new_image = document.createElement('img');
                new_image.classList.add('good-image');
                new_image.style.zIndex = Math.floor(getRandomNumber(-1, 10));

                const currentWidth = last_image.getBoundingClientRect().width / window.innerWidth * 100;
                new_image.style.width = `${currentWidth / 2}vw`;

                const offsetX = getRandomNumber(-2, 3);
                const offsetY = getRandomNumber(-2, 3);

                new_image.style.transform = `translate(${offsetX}vw, ${offsetY}vw)`;

                new_image.src = step.srcMany;
                
                object.append(new_image);
            }

            last_image.remove();
            continue;
        }

        if (step.particles) {
            createParticles(
                step.particles
            );

            continue
        }

        if (step.transform) {
            const elements = document.querySelectorAll(`.${step.element} img`);
            if (elements && step.transform.includes('translate')) {
                elements.forEach((value) => value.animate(
                    {
                        scale: '1.12'
                    },
                    {
                        duration: 100,
                        fill: 'forwards'
                    }
                ));
            }

            await object.animate(
                {
                    transform: step.transform
                },
                {
                    duration: step.duration,
                    fill: 'forwards',
                    easing: 'ease-in-out'
                }
            ).finished;

            if (elements && step.transform.includes('translate')) {
                elements.forEach((value) => value.animate(
                    {
                        scale: '1'
                    },
                    {
                        duration: 100,
                        fill: 'forwards'
                    }
                ));
            }

            continue
        }

        if (step.opacity !== undefined) {
            await object.animate(
                {
                    opacity: step.opacity
                },
                {
                    duration: step.duration,
                    fill: 'forwards',
                }
            ).finished

            continue;
        }

        if (step.delay) {
            await new Promise(resolve => setTimeout(resolve, step.delay));
            continue;
        } 
    }
}

async function moveBowlToShowcase()
{
    const bowl = document.querySelector('.js-bowl');
    document.querySelector('.showcase').appendChild(bowl);

    bowl.animate(
        {
            scale: '1.12'
        },
        {
            duration: 100,
            fill: 'forwards'
        }
    );

    await bowl.animate(
        {
            transform: `translate(${getBowlPositionByAnimationIndex(animationIndex)})`
        },
        {
            duration: 1000,
            fill: 'forwards',
            easing: 'ease-in-out'
        }
    ).finished;

    bowl.animate(
        {
            scale: '1'
        },
        {
            duration: 100,
            fill: 'forwards'
        }
    );

    bowl.classList.remove('js-bowl');
}

function createParticles(color) {
    const container = document.querySelector('.particles-container');

    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.backgroundColor = color;

        container.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const distance = 10 + Math.random() * 35;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.animate(
            [
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${x}px, ${y}px) scale(0)`,
                    opacity: 0
                }
            ],
            {
                duration: 400,
                easing: 'ease-out'
            }
        ).finished.then(() => particle.remove());;
    }
}