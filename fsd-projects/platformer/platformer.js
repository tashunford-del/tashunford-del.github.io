$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid()


    // TODO 2 - Create Platforms
   createPlatform(500, 0, 20, 290)
   createPlatform(700, 400, 50, 50,)
   createPlatform(900, 300, 0, 20, )
   createPlatform(600, 20, 0, 50)
   createPlatform(1200, 200, 0, 50 "green");





    // TODO 3 - Create Collectables
createCollectable("diamond", 200, 170, 0.5, 0.7);
createCollectable("steve", 1350, 50);
createCollectable("max", 200, 50);
createCollectable("grace", 400, 200);
    
    // TODO 4 - Create Cannons
  createCannon("top", 200, 100);
  createCannon("right", 300, 2000);
  createCannon("top", 300, 200);

    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
    }

  registerSetup(setup);
});
