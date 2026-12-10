document.querySelector('.try-button').addEventListener('click', startTryingClicked)
let tryingStarted = false;
function startTryingClicked(event)
{
    const button = event.currentTarget;
    const buttonText = button.textContent
    if (buttonText.trim() == "Try")
    {
        tryingStarted = true;
        const startAnimationButton = document.querySelector('.start-animation-button');
        startAnimationButton.style.display = 'none';

        button.textContent = "Reset";
        document.querySelector('.panel').style.display = 'none';
    }
    else
    {
        tryingStarted = false;
        window.location.href = 'index.html'
    }
}

let draggedElement = null;

let mouseOffsetX = 0;
let mouseOffsetY = 0;

let currentX = 0;
let currentY = 0;

const page = document.querySelector('.table');

document.addEventListener('mousedown', movingStarted);
document.addEventListener('mousemove', movingStayed);
document.addEventListener('mouseup', movingEnded);

document.addEventListener('keydown', interactWithObject);

let currentInteractTarget = null;

function interactWithObject(event) {
    if (event.code !== 'KeyE' || event.repeat)
        return;

    if (!draggedElement || !currentInteractTarget)
        return;

    if (draggedElement.classList.contains('knife'))
    {
        cut();
    }

    else if (currentInteractTarget.classList.contains('pan'))
    {
        fry();
    }

    else if (currentInteractTarget.classList.contains('bowl'))
    {
        putInBowl();
    }
}

async function cut()
{
    const knifeImage = draggedElement.querySelector('.knife-image');
    await knifeImage.animate(
        {
            transform: 'rotate(45deg)'
        },
        {
            duration: 100,
            fill: 'forwards',
            easing: 'ease-in-out'
        }
    ).finished;

    if (currentInteractTarget)
    {
        const color = currentInteractTarget.dataset.particlesColor;
        createParticles(color);
    }

    await knifeImage.animate(
        {
            transform: 'rotate(0deg)'
        },
        {
            duration: 100,
            fill: 'forwards',
            easing: 'ease-in-out'
        }
    ).finished;

    if (!currentInteractTarget)
        return;

    const last_image = currentInteractTarget.querySelector('.good-image')

    if (!last_image)
        return;

    const src = last_image.getAttribute('src');
    const image_src = `${src.substring(0, src.lastIndexOf('-') + 1)}${Number(src[src.lastIndexOf('-') + 1]) + 1}.png`;

    const exists = await imageExists(image_src);
    if (exists === false)
        return;

    if (currentInteractTarget.dataset.cutPieces !== "1")
    {
        const count = Number(currentInteractTarget.dataset.cutPieces.trim());
        for (let i = 0; i < count; i++)
        {
            const new_image = document.createElement('img');
            new_image.classList.add('good-image');
            new_image.style.zIndex = Math.floor(getRandomNumber(-1, 10));

            const offsetX = getRandomNumber(-1, 2);
            const offsetY = getRandomNumber(-1, 2);

            new_image.style.transform = `translate(${offsetX}vw, ${offsetY}vw)`;

            new_image.src = image_src;
        
            currentInteractTarget.append(new_image);
            const currentWidth = last_image.getBoundingClientRect().width / window.innerWidth * 100;
            new_image.style.width = `${currentWidth / 2}vw`;
        
        }
        last_image.remove();
    }
    
    else
    {
        last_image.src = image_src;

        const currentWidth = last_image.getBoundingClientRect().width / window.innerWidth * 100;
        last_image.style.width = `${currentWidth * 1.5}vw`;
    }
}

async function fry()
{
    let last_images = draggedElement.querySelectorAll('.good-image')

    const temp_src = last_images[0].getAttribute('src');
    if (temp_src.includes('fried'))
    {
        alert('It is already fried');
        draggedElement = null;
        return;
    }
        const temp_image_src = temp_src.replace('img/', 'img/fried-');
        const temp_exists = await imageExists(temp_image_src);

        if (!temp_exists)
            return

    const elementToFry = draggedElement;
    draggedElement = null;
    
    elementToFry.style.transform = `translate(${pan_position})`;
    elementToFry.classList.remove('draggable');

    
    if (lastInteractButton)
    {
        lastInteractButton.style.display = 'none';
        currentInteractTarget = null;
        lastInteractButton = null;
    }
    
    const steam = document.querySelector('.pan-steam');

    await steam.animate(
        {
            opacity: 0.8
        },
        {
            duration: 500,
            fill: 'forwards',
        }
    ).finished

    for (let image of last_images)
    {
        const src = image.getAttribute('src');
        const image_src = src.replace('img/', 'img/fried-');
        const exists = await imageExists(image_src);

        if (!exists)
            return

        image.src = image_src;
    }

    await steam.animate(
        {
            opacity: 0
        },
        {
            duration: 500,
            fill: 'forwards',
        }
    ).finished

    elementToFry.classList.add('draggable');
}

function putInBowl()
{
    const targetParent = currentInteractTarget;
    const elements = draggedElement.querySelectorAll('img');

    elements.forEach((value) => {
        targetParent.appendChild(value);
        value.style.zIndex = Math.floor(getRandomNumber(-1, 10));

        const offsetX = getRandomNumber(-1, 2);
        const offsetY = getRandomNumber(-1, 2);

        value.style.transform = `translate(${offsetX}vw, ${offsetY}vw)`;
        value.classList.add("inside");
    })
}

function movingStarted(event) {
    if (tryingStarted === false)
        return;

    const elements = document.elementsFromPoint(event.clientX, event.clientY);

    const element = elements
        .map(element => element.closest('.draggable'))
        .find(element => element !== null);

    if (!element)
        return;

    draggedElement = element;

    const rect = element.getBoundingClientRect();

    mouseOffsetX = (event.clientX - rect.left - rect.width / 2) / window.innerWidth * 100;
    mouseOffsetY = (event.clientY - rect.top - rect.height / 2) / window.innerWidth * 100;

    draggedElement.classList.add('is-dragging');
}

let lastInteractButton = null;
function movingStayed(event) {
    if (tryingStarted === false)
        return;

    if (!draggedElement)
    {
        if (lastInteractButton)
        {
            lastInteractButton.style.display = 'none';
            currentInteractTarget = null;
            lastInteractButton = null;
        }
        return;
    }

    const targetElement = getObjectUnder(event, draggedElement);
    const interactElement = targetElement?.querySelector('.interact-button');
    const cuttableElement = targetElement?.closest('.cuttable');
    const panElement = targetElement?.closest('.pan');
    const bowlElement = targetElement?.closest('.bowl');

    if (lastInteractButton)
    {
        lastInteractButton.style.display = 'none';
        currentInteractTarget = null;
        lastInteractButton = null;
    }

    if ((cuttableElement && draggedElement.classList.contains('knife')) || (panElement && draggedElement.classList.contains('fryable')) || (bowlElement && draggedElement.classList.contains('puttable')))
    {
        if (interactElement) {
            currentInteractTarget = cuttableElement || panElement || bowlElement;
            lastInteractButton = interactElement;
            interactElement.style.display = 'block';
        }
    }

    const pageRect = page.getBoundingClientRect();

    const x = (event.clientX - (pageRect.left + page.clientWidth * 0.5)) / window.innerWidth * 100 - mouseOffsetX;
    const y = (event.clientY - (pageRect.top + page.clientHeight * 0.2)) / window.innerWidth * 100 - mouseOffsetY;

    draggedElement.style.transform = `translate(${x}vw, ${y}vw)`;
}

function movingEnded() {
    if (tryingStarted === false)
        return;

    if (!draggedElement)
        return;
    
    draggedElement.classList.remove('is-dragging');
    draggedElement = null;
}

function getObjectUnder(event, currentObject) {
    const elements = document.elementsFromPoint(event.clientX, event.clientY);

    for (const element of elements) {
        const candidate = element.closest('.interact');

        if (candidate && candidate.querySelector('.interact-button') && candidate !== currentObject)
            return candidate;
    }

    return null;
}

function imageExists(path) {
    return new Promise((resolve) => {
        const image = new Image();

        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);

        image.src = path;
    });
}