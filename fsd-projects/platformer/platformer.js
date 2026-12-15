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
    createPlatform(140, 620, 220, 20, "lime");
    createPlatform(340, 520, 220, 20, "deepskyblue");
    createPlatform(540, 420, 220, 20, "orange");
    createPlatform(740, 320, 220, 20, "hotpink");
    createPlatform(940, 220, 220, 20, "purple");
    createPlatform(1140, 120, 220, 20, "gold");





    // TODO 3 - Create Collectables
    createCollectable("diamond", 230, 580, 0, 1);
    createCollectable("max", 430, 480, 0, 1);
    createCollectable("grace", 630, 380, 0, 1);
    createCollectable("steve", 830, 280, 0, 1);
    createCollectable("kennedi", 1030, 180, 0, 1);
    createCollectable("database", 1230, 80, 0, 1);
    
    // TODO 4 - Create Cannons
    createCannon("top", 300, 3000);
    createCannon("left", 500, 2500);
    createCannon("right", 350, 3500);
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
    }

  registerSetup(setup);
});
