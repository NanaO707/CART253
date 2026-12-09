# Reflective Journal
My thoughts and reflections on the bodies of work done in CART 253...

## 2026/10/08 - Website Prototype

I originally joined the class later in the semester, and with the help of my prof, she showed me how to use GitHub Pages, which is something I had never used, so it took some time to acclimate. I find GitHub Pages to be a useful tool, and in the future I would rely on it for portfolio purposes. The linking of pages is similar to using pure html, which came in handy!

The process of creating a repo was easy since I already had prior experience doing so. When creating a repo, I did not use the terminal (git bash) but instead directly through GitHub and with HTTPS. I grappled with the thought of using GitKraken to write my commits instead of GitHub, but I opted for the extension for GitHub directly in VS Code for simplicity. Something I enjoy in life, and when it comes to projects, is organization, so creating all the folders was therapeutic. One for Challenges, Prototypes, and Classwork. 

When choosing visuals for my website, I wanted it to look clean with a flashy banner. I relied on the resources provided in the assignment documentation for its syntax. Although I wish I had leaned more into stylization because the website felt as if it was lacking some personality, especially in font type and color. However, I cannot directly use CSS with markup, which I did attempt earlier.

![pic of website homepage](<images/Screenshot 2026-10-08 223833.png>)  
---

## 2026/10/10 - Representational, Abstract, and Really Weird Prototype 

For " House is home," I created a static image of a house using basic shapes like rectangles and one triangle. By looking up references on p5, I used rectMode(CENTER) for all the rectangles so the new center position of the rectangle was 400,400 when making the windows. When making the roof, I had originally written the wrong points because in my head the triangle was positioned from its center like the rectangles.  I later realized I confused the two when messing around with arbitrary numbers. I like the use of color, and I hope people might recognize it's a nod to “Painted Ladies”. I would further develop it by making window ridges, a more detailed roof, and a door with a doorknob.


For the abstract prototype, I took a more experimental approach, not really 100% knowing which direction I was heading in. With the help of p5 resources, I experimented with geometry. I had prior knowledge of WebGL from around a year ago, so I was a little rusty with the syntax. I was surprised when a third color was added to lerp that it became like an emissive color. Once I decided on a cylinder, I zoomed in the camera position to emulate being trapped in a stained glass illusion. I hope that people have fun playing with the mouse back and forth until they get dizzy, as I have. I would further improve this maybe by incorporating more colors.


Lastly, for the very weird prototype, I immediately thought of adding eyes to the piece. I searched for eye assets on itch and as well as an image with multiple eyes to potentially slice. I went with a sprite sheet and turned it into a gif using bulkpic. I looked at p5 resources to check how to use images or if gifs were supported. I learned how to load images with an async setup. I was surprised that resize changes the image/gif size for every single one. I like how each time you load the project, the eyes size and position are different. I hope people feel uneasy with all the eyeball gifs. I would add different color variations on the eyeballs and eyeballs following the user's cursor.


### Representational

![House](<images/HouseSC.png>)

### Abstract

![Picture of abstract](images/AbstractSC.png)

### Really Weird
![eyeballs everywhere](<images/eyeballSC.png>)

---

## 2026/10/11 - Variable Prototypes


### Variable01

For the bunny prototype, I decided to create a bunny face. The eyes took more finagling, and I learned to create evenly spaced ellipses. I also used stroke and stroke weight for the first time to create leaves. I played with the values to get the desired result. A bad habit I have is adding arbitrary values sometimes for my variables and tweaking them as I go. Alongside, I kept adding additional variables that weren't necessary, making the bunny not move as one and breaking it down into different parts. I hope people find it cute and a little silly. I would attempt turning this into an interactive experience where the bunny chases the carrot using WASD for movement.

![bunny](<images/Screenshot 2026-10-11 221245.png>)




### Variable02

For the heart prototype, I learned how to create a beating heart using p5.  For making the heart shape, I approached it by breaking it down into 3 shapes (2 circles and a triangle). The easy part consisted of changing the heart color. The following step was having it grow as the mouseX and mouseY go towards the bottom of the screen. What surprised me is for growing as the mouse drags that if I didn't include mouseY, the heart would turn upside down because the values of the heart became negative. The hardest part was including a beating heart using frameCount and combining the other effects. I hope people enjoy the meaning of this piece, that love permanently changes you. I would further develop this idea by adding sound effects to the heart and perhaps trying to draw an anatomically accurate heart using shapes.

![heart](<images/Screenshot 2026-10-11 221213.png>)




### Variable03

For "Let me in", I wanted to explore a spookier subject matter. Although the drawing itself is a simple door, doors collectively have so many metaphors, whether it's something we avoid behind a locked door or opening doors and opportunities. I learned to use palette lerp with the help of p5, since from a previous project lerpColor was only able to combine 2 colors. What surprised me was pallette lerp is a very customizable function with time, colors, how long each color can appear for, and looping it with modulo. I hope people get a bit creeped out. I would love to develop this further by adding multiple doors and adding monsters behind some of them, with humans behind others.

![door](<images/Screenshot 2026-10-11 221140.png>)


---

## 2026/10/20 - Conditional Prototypes

### Conditional 01


In this prototype, I explored three random monsters popping up from under the bed. I found it challenging to get all three different types of monsters to pop up. The slime would be the only monster displayed since my code would use the first image of the array. I hope people enjoy the spooky themes and the randomized monsters with different sizes as well! I would further develop fixing after 3 clicks, it resets and you have to click 3 times again to randomize. I would add more monster variations and maybe different places like a desk, drawer, and closet.  

![spooky bed](<images/Screenshot 2026-10-19 020938 (1).png>)



### Conditional 02
For the fish prototype, I was excited to make two fish that swim towards each other when the word love is spelled out. I learned more about taking key types in p5, as some of the syntax was different than my prior knowledge. I learned to use slice, which takes only the last 4 letters the user types. I explored using string in this prototype. I was surprised that when I typed backspace, it would show up as backspace on the screen. I fixed it by adding that it only takes keys that are one character. I hope that users find it cute and charming. I would add that when the fish finally are together, a heart appears and grows. 

![fish in love](<images/Screenshot 2026-10-19 134539.png>)



### Conditional 03
For the rain and grass prototype, I decided to go for a nature theme. I was also reminded of the rainy weather from that week. I learned to make elements such as lines grow and retract in p5. I was surprised that strokeWeight extended between frames, making my rain thicker than intended. I enjoy the rain effect the most, and I hope people find it soothing. To further develop this, I would add sun and clouds that emerge as well in the sky on click. 


![rain](images/Screenshot%202026-10-20%20151336.png)

---
## 2026/10/21 - Event Prototypes

### Event 01

For this prototype, I wanted to explore the musicality of tap shoes and performance. I thought it would be cute if, once you double-clicked on the shoes, you'd be able to see tap shoes dancing across the screen. I used distance here for the first time in my personal prototypes. I used it to calculate how close the click was to the first and second images. I also used imageMode center, which I previously used for rectMode center and ellipseMode center, but learned that it works on images as well. I hope users find the concept fun. I would make the shoes move up and down to make it appear more like tap dancing.

![tap shoes](<images/Screenshot 2026-10-21 223652.png>)



### Event 02

Snake Wonders was inspired by playing snake.io a lot as a child, and I wanted to create a similar visual with circles, except using keyPressed instead of the classic mouse mechanic. I hope it brings out some nostalgia. I learned to use lerp with p5, and it was similar to UE5 but with different syntax. What surprised me is that when drawing out the body, I had to do so from the body to the head. Otherwise, the snake body hid its head. I would further add orbs to pick up that make the user's body grow bigger.

![snake](<images/Screenshot 2026-10-21 215758.png>)



### Event 03

For this prototype, Skeleton Melodies was the one I had the most fun with. When searching for 3 different sound effects that might go together, it was a lot of trial and error. I used the same 120 bpm to test what sounded best altogether. I decided to separate the screen into 3 parts with mouseX to simplify my life and code, which paid off in the end. I experimented with sound using p5's respective resources and loop. I found it surprising that using alpha white with tint didn’t add a white overlay, and nothing changed. I hope people have fun with how the different sounds blend on click. I would add more skeletons and more instrumental sound effects to make a symphony using more events such as mouseWheel or keyPressed.


![skeleton parts](<images/Screenshot 2026-10-21 234542.png>)
---

## 2026/11/02 - Functions Prototypes

## Functions 01

While making the lamp prototype, I dabbled in using a GIF and an image. Once you double-click, the animation plays of the lamp turning on. I tried to use .hide() and .show(), but after looking at p5, I found out you can only use those for HTML elements. I accidentally gave two variables the same name, which broke my code. What's cool is that the lamp appears to be static, and on double-click it becomes an animation, almost as if the lamp is coming to life. I would further add a sound integration for when the lamp turns on/off.


![lampy](<images/Screenshot 2026-10-24 161528.png>)


## Functions 02

For the Nyan Cat prototype, I wanted to incorporate arcs and learned how to use them in p5 with a slight spin-off of the original. What’s cool is the cat's position is calculated using sin and cos to follow the arc. Also I learned that the syntax is PIE, TWO_PI, QUARTER_PI,etc. and is new knowledge that I have in my repertoire. I would also add the cat moving left and right along the rainbow and perhaps varied colors following the mouse. I hope it brings some joy and nostalgia by seeing an old internet meme in a different context.

![nyan cat](<images/Screenshot 2026-11-02 004618.png>)




## Functions 03

For the stars prototype, there is only a single star per frame, and it changes positions quickly to make it look like multiple stars. I love that the screenshot shows only one star, and the live feed feels like a different experience entirely. It was my first time using quad, and all the x and y values started to blend together in my brain. I hope people find the effect fun with the tracking of the mouse. I would add a more detailed background with a moon with holes.


![star](<images/Screenshot 2026-11-02 003545.png>)
---


## 2026/11/08 - Array Prototypes


## Arrays 01

For the soapy prototype, the idea popped into my head while I was cleaning my sink. I added a lot of arrays for the speed, x, y, and size. What surprised me was that forgetting to use a single [i] made the soap disappear completely because the speed became “not a number” according to JavaScript. I hope people enjoy the soapy nature of this prototype and that it maybe reminds them to clean. I would add bubbles appearing once the soap moves vertically, with it being tied to its speed.  


![soapy army](<images/Screenshot 2026-11-08 150431.png>)

## Arrays 02

For the sound effects prototype, I added an array of sound effects, 5 to be exact. The vision for this idea was to experience a bunch of random sound effects that leave users a little confused and slightly amused. I initially put play inside draw, which caused a lot of errors, so I changed it to a click event. For the gradient, I used the method we had done in class but slightly altered it to be an array instead. For loading the sound effects, it took me a bit longer to get it down since I added the wrong path. I would add the gradient changing color on each click to give each sound effect a different color. 

![gradient](<images/Screenshot 2026-11-08 150510.png>)


## Arrays 03

For the magic eight ball prototype, I had a lot of fun bringing back childhood nostalgia, and I hope it does the same for others as well. I used an array to list the different possible responses and a shake array to alter the speed randomly. I decided to separate the interactions into two events, mousePressed() and mouseReleased(), to shake the ball and then await the answer. I would change it to require the user to hold the mouse for 5 seconds to receive their prediction. 


![magic eight ball](<images/Screenshot 2026-11-08 150443.png>)

---

## 2026/11/18 - Final project (Week 1)

In the first week of my final project, I wanted to flesh out a core theme. I knew I wanted to work with mirror shards, and I often brainstormed in the shower. Mirrors' symbolism can extend to our self-image, reflection, distortion, and memories. I feel that as I’ve grown older, a lot of pain and sadness resides in me, specifically after losing my mom. For the project, I wanted to highlight times of earnest joy and innocence from my childhood to reconnect with a younger and innocent part of myself. I used Figma as a mood board and to jot down ideas for a cohesive workflow.

Using 5 broken mirror shards, I want to create an interactive puzzle with users, where every piece represents unlocking a hidden memory. Shard 1: Twisting a swing as a child and letting it unravel. (childhood fun) Shard 2: Crying really hard because you have to throw your favourite PJ’s away since they don’t fit anymore. Shard 3: Helping my mom bake apple muffins and afterwards licking the batter. Shard 4: Preschool playtime: you are randomly given your favourite activity (painting station). Shard 5: Learning to braid by using the end pieces of my fairy Halloween costume (I was 5). 

After unlocking every memory through a click, the user will be able to puzzle all the shards together(draggable feature), revealing a childlike crayon drawing of a heart and a message in typewriter fashion saying: reconnect and remember your little self.

For the coding aspect, I was thinking a lot about organization. I feel like my scope might be too big, considering there are 5 different interactions and 1 final one. Right now, I’m focusing on providing a basic base of only 5 shards being clickable with an array of identifiable strings for each memory. Stage one is reusing the same image of a glass shard, so I don’t hit a roadblock focusing on every asset being perfect at first. I also came up with a title that I feel encompasses the idea and heart behind the project: Innocuous Memories: shards of the past. 

Mechanics: Click on any mirror shard(no fixed order). Each shard button pops up that says Return to missing pieces.  

Swing: twist and unwind the swing at least once. 
Pj’s: throw them in the garbage can. Once it’s thrown, you hear a child crying sound effect.
Bake: Drag the mouse over the cake batter to “lick” it clean.
Painting: Brush strokes appear on a blank canvas; 3 colour options(red, green, blue)
Braid: 3 strands moving to create a braid.

After each task is done: a typewritten text appears explaining the memory. Relaxing sound effects.

Drag each shard into the proper place to reveal the last image. Sound effects: heart beating, with ambiance.
 
Visual details: typewriter text effect, buttons, hand-drawn crayon images. Unsure about assets; likely a mix of p5shapes and digital drawings.


![Moodboard](images/Screenshot%202026-11-18%20221027.png)

---

## 2026/11/25 - Final project (Week 2)

For week 2, I made sure each click works with each individual fragment of the mirror.  I decided to restructure the code a bit by creating a reusable function containing the parameters for the name, x, and y variables for every memory name and its position. All five shards are in an array that uses a simple console log to test switching(clicking) between memories.  I also added a universal button to allow users to go back to the main scene, otherwise known as the mirror. When doing so, there was a bug where the button didn’t work every time since one click was being received as two. The bug derived from the button bringing me back to the mirror scene, since mousePressed ran at the same time. Whenever my mouse was on a shard, the memory would reopen. I fixed it by using mouseClicked since it waits until the mouse is released. 

I worked on the painting station memory where users can paint a drawing, hopefully to inspire creativity. The writing aspect/ story elements are currently missing. I discovered the use of pmouse with p5, allowing me to hold the mouse position from the previous frame. This makes the painting feature look more fluid and less static. The paint is created using a stroke and using createGraphics to act as a second canvas referencing p5. The background erases everything every frame. For now, it currently has only one color, red, without the visible dialogue. In Google Docs, I began writing out the story elements for the shards. 

I also worked on the PJs memory, where users can hold the mouse on the PJs and throw them away in the trash, or, in code, the PJ image doesn’t draw when the mouse is released on the trash. I made a small error when doing the draggable feature where I accidentally wrote pjs.x twice, so it only moved horizontally. At first, I put the draggable code in draw instead of mousePressed, so the PJs would drag by default. I initially didn’t take the image's center and wrote the width/2 and height /2, but its original image was divided by two already, so it had to be divided by 4 for its center. 

In writing the code for the mouse detection for the painting and pjs, I realized I was using redundant code for calculating the detection of objects. Before, I had them separated into their own functions doing the same calculation, so I made a universal function with parameters for better practice and got rid of code as well. 

I plan on beginning the apple muffin batter memory as my next memory. Right now the idea looks less pretty but is functional; I think polishing will take place in the last week. As bare-bones as it is, it works. I do think I’m a little tight on time, but I still think I can push out the final product as intended. I think worst-case scenario I may cut out the final scene. I really love the story behind this project, so I think once I add the story part it’ll be extra heartwarming. I think right now it has a more silly essence. 

![Shards](<images/Screenshot 2026-11-25 231508.png>)
![pj's](<images/Screenshot 2026-11-25 231517.png>)
![paint station](<images/Screenshot 2026-11-25 231540.png>)

---
## 2026/12/2 - Final project (Week 3)

For week 3, I focused on the apple batter memory. The idea being a nod to licking leftover batter of my moms baked muffins. I wanted users to drag the mouse over the leftover batter in a bowl to "lick" it clean, just like I used to as a child. I used createGraphics similar to the painting station memory and the batter had its own layer. Since the background redraws every frame, the licked spots would come back right away without it. I had to make adjustments to make the licking work which is where I discovered erase in p5. This allowed me to make holes in a layer instead of adding color.


I had trouble using it initially and nothing would erase. The bug came from using noStroke so when I drew the batter in setup it interfered making my lines I was erasing invisible. The fix was simple, I just added the stroke back right before the line fixed it. I also made a small error where I wrote mousePressed instead of mouseIsPressed, so it erased just by hovering.


I won't lie, the batter idea felt amazing in thoughts yet not in practice. At first I thought the bowl being realistic and the batter an ellipse wouldn't match. I tried adding multiple ellipses but at the end simply using one still looked the best. It had a cartoony kind of silly look that still matched the essence of the project's childhood wonder so I kept the mixed media format.


Deciding when the memory is finished was a bit of a hurdle. I originally wanted it to unlock once all the batter was gone, but checking every pixel was too complicated for my timeline. I went with a simpler solution, a trusty timer! I reused a concept in other languages deltaTime but in p5, to calculate the length of time passed in milliseconds. I implemented it only while the user is erasing/licking the batter. After 5 seconds of licking, the story  elements unlock.


Every memory needs to show its story once it's done, so I made a function called memoryStoryTxt with a message parameter. Then I noticed the batter and the swing would both check if 5 seconds had passed. As a result I made another function called unlockStory to be the universal check. I also learned that numbers passed into a function are only copies, which is why each memory still needs its own timer counting up. It's the same idea as last week, where I kept noticing repeated code and turned it into one function. I was able to complete the story in google docs!


In all honesty I'm behind my original schedule. Commenting and reorganizing my code took longer than planned, but I think it's worth it since everything is easier to read now. Next, I need to build the swing and the braid, then add the story text, sound, and an ending. I am leaning more into thinking that the final puzzle might be cut. An issue I often find myself facing is whether its game jams or school projects are over-scoping the full circle grander idea and the realistic timeline that persists under every circumstance.


![alt text](images/image.png)



## 2026/12/07 - Final project (Week 4)

Week 4 was the busiest week. I built the last two memories, added the story, sound, and an ending, and polished the visuals.The week of December 3rd, I got sick twice on Monday and the weekend and ended up making a visit to the hospital. My health was not at its highest peak, and I lost several days I had planned for the project. When I looked at the work, I had to be realistic about what I could finish and I rescoped. I focused most of my energy on getting all five memories working with their stories.

For the swing, my plan in week 1 was to twist it and let it unravel. However, I realised the twisting would be much more difficult to implement with images so I changed it to pushing the swing instead. Here I was able to use rotate and translate to move the origin to where the ropes are tied to swing from the very top. When the mouse is released, the swing keeps going because of a simple gravity calculation. The more it's tilted, the more it gets pulled back to the middle allowing it to move back and forth like a real swing. Multiplying the speed by 0.99 every frame slows it down until it stops. I spent quite a bit of time finnicking with the values until it felt right. I also tested following the mouse with a map but it was stiff. Pmouse ended up closer to what I had envisioned because it felt more like pushing a friend on a swing. One bug took a while to find was the story never showed because I wrote abs(swingTime) instead of abs(swingSpeed).

The braid was the hardest memory  and one that I'm really proud of how it turned out. I cut three strands out of a fairy costume photo so they'd look like real fabric in Photoshop. This memory feels very interactive and similar to the feeling I had as a kid. I thought about how the users could experience that calmness so I made it click the left side and then the right side. With this the braids calculate being crossed over and interchanged to create the effect. I used a boolean to keep track of what sides turn it is. The strands swap places in an array using destructuring making two values in one line. Every cross of the braid it gets added to an array and the braid incrementally is built piece by piece. Adding the tilting for the sides really helped make it look like a braid. Issues I ran through was at one point the sketch froze on the fourth click because I was reading from the wrong array. The braid stops at 8 crosses and loose strands always hanging at the end similar to real life and in my memorie!.

For the painting station, I put the painting on an easel image. I think this small add on really helped elevate the feeling from that memory. I adjusted the second layer to be the same size as the canvas in the image. I also added the 3 colours palette where pressing 1, 2, and 3 keys changes the paint.

The story was already written in google docs but I had added it to the code for each memory. Instead of a typewriter effect I opted for a fade in and changed the font. I added the crying sound for the PJs, like I planned in week 1, and decided to add background music for ambiance and I think it elevated the project quite a bit. Although pushing to GitHub failed because my music file was 108 MB. After a quick google search there was a 100 MB limit, so I had to undo my commits. I also tried to shorten the music but it was in the wrong file format so I simply chose different music from freesound that was just as lovely and didn't break my git repository. I also reused the gradient from my arrays prototype because the black bg felt bleak and not like a childhood wonder at all. I also used a button style from Uiverse.io because the default one was lacking visually.

Like I thought might happen in week 2, I cut the final puzzle because of the time I lost while sick. Instead, once all five memories are done, the mirror shows an ending message, and clicking reloads the page to start over. I'm proud of how it turned out. It went from a silly essence to something that actually feels like my childhood in a lot of ways. Still an homage to continuously learning and I'm working a lot individually and spending time with myself like I did in the braiding memory. I do love this project message and I hope it translates through my code, imagery, and sounds. It was a nice sentiment to think back on these memories when writing as well as coding. It's funny in a way because I was stressed a lot but in the end I did get to revisit my memories locked further in my brain.

![alt text](<images/Screenshot 2026-12-09 013537.png>)
![alt text](<images/Screenshot 2026-12-09 013555.png>)
![alt text](<images/Screenshot 2026-12-09 013613.png>)
![alt text](<images/Screenshot 2026-12-09 013657.png>)
![alt text](<images/Screenshot 2026-12-09 013713.png>)
![alt text](<images/Screenshot 2026-12-09 013731.png>)
![alt text](<images/Screenshot 2026-12-09 013743.png>)