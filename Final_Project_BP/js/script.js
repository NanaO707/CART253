/**
 * Innocuous Memories: shards of the past
 * Bella Perez
 * 
 * Innocuous Memories is an interactive story and while playful it also earnestly reconnects with my childhood wonder through tears, solace and jubliee.
 */

"use strict";

//reusing the same image 
let shardImg = [];
//all 5 shards
let shards = [];

//pj memory images
let pjsImg;
let trashImg;

//sounds

//pjs crying sound
let cryingSound;
let bgMusic;

//for bg music
let musicOn = false;

//bowl image for apple muffins memory
let bowlImg;
let batter;

let eraseBatterTime = 0;

//user holding pjs
let draggablePjs = false;
//variable for if the pj's are in the garbage
let pjsInGarbage = false;

// the main mirror scene
let currentMemory = 'mirror';

//story opacity
let storyFade = 0;

//button to return to mirror scene
let homeButton;

//fairy dress braid strands
let braidImgs = [];

//the strands that crosses over to make the braid
let braidCrosses = [];

//braid spots left middle right
let braidOrder = [0, 1, 2];

//where the braid is
let braid = {
    x: 960,
    y: 150
}
//left side of the braid
let braidLeft = true;

//paint colors variable
let paintColor;

//the visual graphics
let painting;

//paint time 
let paintTime = 0;

//easel img 
let easelImg;

//easel width,height and x & y 
let easel = {
    x: 560,
    y: 40,
    w: 800,
    h: 1000
}

//the painting box width,height and x & y 
let paintingBox = {
    x: 762,
    y: 230,
    w: 400,
    h: 458
}
//pjs x&y
let pjs = {
    x: 200,
    y: 450,
}
//trashCan x&y
let trashCan = {
    x: 1500,
    y: 100,
}

//the bat
let batterBox = {
    x: 660,
    y: 240,
    w: 600,
    h: 600
}

//swing image
let swingImg;

//the swing x & y 
let swing = {
    x: 960,
    y: 200
}

let swingAngle = 0;
let swingSpeed = 0;
let swingTime = 0;



/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {

    //create canvas
    createCanvas(1920, 1080);

    //load images
    shardImg = await loadImage('assets/images/craiyon_223825_image.png');
    easelImg = await loadImage('assets/images/f377de27-6323-42ce-8db3-aacb325cf76b.png');
    pjsImg = await loadImage('assets/images/craiyon_205903_image.png');
    trashImg = await loadImage('assets/images/craiyon_205032_image.png');
    bowlImg = await loadImage('assets/images/craiyon_141437_image.png');
    swingImg = await loadImage('assets/images/vecteezy_simple-wooden-swing-with-rope-hanging-isolated_73682323.png');

    //load sounds
    cryingSound = await loadSound('assets/sounds/753414__kevp888__240811_165557_fr_toddler_crying.wav');
    bgMusic = await loadSound('assets/sounds/759641__migfus20__emotional-piano.mp3');

    //load fairy dress strand parts
    braidImgs = [
        await loadImage('assets/images/s1.png'),
        await loadImage('assets/images/s2.png'),
        await loadImage('assets/images/s3.png'),
    ];


    //array of memory shards with each pos and name using a function with parameters
    shards = [
        //5 memory shards
        createShard('Swing', 100, 150),
        createShard('Pjs', 100, 550),
        createShard('Apple Batter', 610, 350),
        createShard('Paint Station', 1200, 150),
        createShard('Fairy Dress Braid', 1200, 550),
    ];

    // creating button to return home 
    homeButton = createButton('Return to missing shards');
    //button pos
    homeButton.position(50, 50);
    //on mouse clicked returns to mirror memory and hides the button
    homeButton.mouseClicked(returnToMirror);
    //default set to hide
    homeButton.hide();

    //referencing p5
    painting = createGraphics(paintingBox.w, paintingBox.h);

    //referencing p5
    batter = createGraphics(batterBox.w, batterBox.h);

    //no outline
    batter.noStroke();
    //fill color
    batter.fill('#e4be7b');

    //batter leftover chunk for now
    batter.ellipse(305, 335, 280, 250);

    //red paint
    paintColor = color(255, 0, 0);

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(0);

    //if the current memory is the full broken mirror
    if (currentMemory === 'mirror') {
        //for loop to draw all the shards 
        for (let i = 0; i < shards.length; i++) {
            image(shardImg, shards[i].x, shards[i].y);

        }

    }
    //paint station memory draws the canvas
    else if (currentMemory === 'Paint Station') {
        drawPaintCanvas();
    }
    //pj memory and draws the trashcan and pjs
    else if (currentMemory === 'Pjs') {
        drawPjs();
    }
    else if (currentMemory === 'Apple Batter') {
        drawBatter();
    }

    else if (currentMemory === 'Swing') {
        drawSwing();
    }

    else if (currentMemory === 'Fairy Dress Braid') {
        drawBraid();
    }

    else {
        //calls memorytext function
        memoryNameTxt();
    }

}
/**
 * draw the paint canvas
*/
function drawPaintCanvas() {
    // detects if the mouse is inside the easel and that mouse pressed is true
    if (mouseIsPressed && detectObjectOnMouse(paintingBox.x, paintingBox.y, paintingBox.w, paintingBox.h)) {

        //red paint (placeholder)
        painting.stroke(paintColor);
        //line thickness
        painting.strokeWeight(20);

        painting.line(
            //uses pmouse to track every frame consistently 
            pmouseX - paintingBox.x,
            pmouseY - paintingBox.y,
            mouseX - paintingBox.x,
            mouseY - paintingBox.y
        );

        paintTime += deltaTime;
    }

    image(easelImg, easel.x, easel.y, easel.w, easel.h);
    //shows the image/painting 
    image(painting, paintingBox.x, paintingBox.y);

    unlockStory(paintTime, "As a small child in preschool, my favourite station during activities was always painting. It felt like the one place where I could be in solitude and happiness in the bursting ability to create.")
}

/**
 * On keypressed pressing 1,2, or 3 changes paint color to red,green,or blue 
*/
function keyPressed() {

    //red
    if (key === '1') {
        paintColor = color(255, 0, 0);
    }
    //green
    else if (key === '2') {
        paintColor = color(0, 255, 0);
    }
    //blue
    else if (key === '3') {
        paintColor = color(0, 0, 255);
    }
}
/**
 * drawBraid function
*/
function drawBraid() {

    let tilt = 0.6;

    //loops every braid cross over
    for (let i = 0; i < braidCrosses.length; i++) {
        push();
        //each strand is lower 
        translate(braid.x, braid.y + i * 45);

        //tilt the strand
        rotate(tilt);

        //a small strand goes over the other
        image(braidImgs[braidCrosses[i]], -30, -70, 60, 150);

        pop();

        //alternates the tilt for the next strand 
        tilt = -tilt;
    }

    //loose strands start where the braid ends 
    let looseY = braid.y + braidCrosses.length * 45;

    //loops 3 spots of left middle right
    for (let i = 0; i < 3; i++) {

        push();

        translate(braid.x, looseY);
        //spreads the strands out 
        rotate(0.25 - i * 0.25);

        //the strand on its spot 
        let strand = braidImgs[braidOrder[i]];

        //draw braid image in its spot 
        image(strand, -40, 0, 80, 300);

        pop();
    }

    //if  the braidcrosses is done the story is revealed
    if (braidCrosses.length >= 8) {

        memoryStoryTxt("I used to own a fairy Halloween costume that I wore year-round; when bored, I taught myself how to braid with the strands that looked like long leaves. A calming pastime that I hold dear.");


    }
}

/**
 * drawSwing function
*/
function drawSwing() {

    //mouse pressed and dragging the swing in either direction pushes it
    if (mouseIsPressed) {
        //calculates how far the mouse moved and makes it a small push
        swingAngle += (mouseX - pmouseX) * 0.004;
        //no swinging while mouse is pressed
        swingSpeed = 0;

    }

    else {
        //pull swing back to the original pos 
        swingSpeed -= swingAngle * 0.006;
        //speed goes down slowly
        swingSpeed = 0.99 * swingSpeed;
        //moves the swing
        swingAngle += swingSpeed;


        //calculatees time for when the swing is moving. referencing abs() p5
        if (abs(swingSpeed) > 0.001) {
            swingTime += deltaTime;
        }
    }

    push();
    //new swing origin point
    translate(swing.x, swing.y);
    //twisting swing
    rotate(swingAngle);
    //draws swing
    image(swingImg, 0, 0, swingImg.width / 6, swingImg.height / 6);
    pop();

    //5 secs of swinging unlocks a story element
    unlockStory(swingTime, "As a kid, swinging at recess was always fun, not even necessarily being the one on the swing but being a vehicle to bring my friends joy through pushing their swing.");


}
/**
 * placeholder style of each memory name
*/
function memoryNameTxt() {
    fill(255);
    textSize(50);
    text(currentMemory, 500, 500);
}

function memoryStoryTxt(message) {

    //text slowly fades in 
    storyFade = min(storyFade + 3, 255);

    stroke(0, storyFade);
    strokeWeight(1);
    fill(255, storyFade);

    //font
    textFont('Kristen ITC')
    textSize(30);
    textAlign(CENTER, CENTER);
    //text within the box
    text(message, 200, 520, width - 400, 220);

    //reset alignment 
    textAlign(LEFT, BASELINE);
}


/**
 * Function to create each shard using different names, x & y positions
*/
function createShard(name, x, y) {

    let shard =
    {
        name: name,
        x: x,
        y: y
    };

    return shard;

}

/**
 * One function that detects when the mouse is on an object.
*/
function detectObjectOnMouse(x, y, w, h) {

    //calculates between the left & right and then -->top/7bottom
    return mouseX > x &&

        mouseX < x + w &&

        mouseY > y &&

        mouseY < y + h;
}
/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function mousePressed() {

    //bg music on first click and then loads and loops
    if (bgMusic && !musicOn) {
        //loops 
        bgMusic.loop(true);
        //plays
        bgMusic.play();

        musicOn = true;
    }

    if (currentMemory === 'mirror') {

        //for loop for every shard and uses the array of shards.
        for (let i = 0; i < shards.length; i++) {

            //if true when you click it the respective memory is shown and detects if the mouse is in the hitbox for each shard
            if (detectObjectOnMouse(shards[i].x, shards[i].y, shardImg.width, shardImg.height)) {

                //changes to current memory clicked on shard and shows return button
                currentMemory = shards[i].name;
                homeButton.show();
            }
        }
    }
    //pjs draggable only in its respective memory when clicked
    else if (currentMemory === 'Pjs') {
        //detects if the mouse is on the pjs
        if (detectObjectOnMouse(pjs.x, pjs.y, pjsImg.width / 2, pjsImg.height / 2)) {
            //pjs become draggable
            draggablePjs = true;
        }
    }
    //braid going left and right
    else if (currentMemory === 'Fairy Dress Braid') {

        // if the braid isn't finished and if the click side matches the right or left
        if (braidCrosses.length < 8 && ((braidLeft && mouseX < braid.x) || (!braidLeft && mouseX > braid.x))) {

            //the outer strand over the middle 
            if (braidLeft) {
                //left strand changes with the middle 
                [braidOrder[0], braidOrder[1]] = [braidOrder[1], braidOrder[0]];
            }

            else {
                //right strand changes with the middle
                [braidOrder[2], braidOrder[1]] = [braidOrder[1], braidOrder[2]];
            }

            //the strand that goes over the middle is added to the braid
            braidCrosses.push(braidOrder[1]);
            //makes true false and vice versa for the braid side
            braidLeft = !braidLeft;
        }

    }
}

/**
 * Returns to mirror scene and hides the button. resets fade 
*/
function returnToMirror() {
    currentMemory = 'mirror';
    homeButton.hide();
    storyFade = 0;
}
/**
 * draws the trash and pj images 
*/
function drawPjs() {
    //if the pjs are draggable then the pj x & y calculates the movement and the center of it's axis
    if (draggablePjs === true) {

        pjs.x = mouseX - pjsImg.width / 4;
        pjs.y = mouseY - pjsImg.height / 4;
    }

    //if pjs are not in the garbage can then the pjs image is drawn
    if (pjsInGarbage === false) {
        //drws pjs
        image(pjsImg, pjs.x, pjs.y, pjsImg.width / 2, pjsImg.height / 2);
    }

    //draws trashcan
    image(trashImg, trashCan.x, trashCan.y);

    if (pjsInGarbage === true) {

        //story text
        memoryStoryTxt("I would always wear the same pyjamas as a kid, with the small pink pattern. I eventually grew too big for them, and they had formed small little holes, and with that they had to be thrown out. I cried and shrieked as my attachment to objects was unforgiving.");

    }

}
/**
 * on mouse release the pjs aren't draggable. When on the trashcan the pj's are not visible.
*/
function mouseReleased() {
    //if pjs are draggable on the trash can
    if (draggablePjs === true && detectObjectOnMouse(trashCan.x, trashCan.y, trashImg.width, trashImg.height)) {
        //pjs aren't drawn
        pjsInGarbage = true;

        //play crying sound
        cryingSound.play();
    }

    draggablePjs = false;
}

/**
 * detects if the mouse is inside the batter and that mouse pressed is true.
*/
function drawBatter() {

    if (mouseIsPressed && detectObjectOnMouse(batterBox.x, batterBox.y, batterBox.w, batterBox.h)) {

        //sets erase to full strength referencing p5
        batter.erase(255);

        //stroke set to visible 
        batter.stroke(255);
        //line thickness
        batter.strokeWeight(60);

        batter.line(
            //uses pmouse to track every frame consistently 
            pmouseX - batterBox.x,
            pmouseY - batterBox.y,
            mouseX - batterBox.x,
            mouseY - batterBox.y
        );

        //stops erasing
        batter.noErase();
        //calculates  in milisecs time batter is being erased
        eraseBatterTime += deltaTime;
    }
    //draws bowl
    image(bowlImg, batterBox.x, batterBox.y, batterBox.w, batterBox.h);
    //draws batter
    image(batter, batterBox.x, batterBox.y);

    //5 secs of erasing batter unlocks a story element
    unlockStory(eraseBatterTime, "My mom used to bake apple muffins, and I, as a child, would love nothing more than licking the leftover batter. My mom would offer happily and smile at my glee.");

}
/**
 *Unlock the story function with parameters
*/
function unlockStory(time, message) {
    //5 seconds after it unlocks a story element 
    if (time > 5000) {
        //the story message per memory
        memoryStoryTxt(message);
    }

}
