function towerOfHanoi(n, fromRod,  toRod,  auxRod){
        if (n == 0){
            return;
        }
        towerOfHanoi(n - 1, fromRod, auxRod, toRod);
        console.log("Disk " + n + " moved from " + fromRod +
        " to " + toRod);
        towerOfHanoi(n - 1, auxRod, toRod, fromRod);
    }

    // Driver code
    var n = 3;
    
    // A, B and C are names of rods
    towerOfHanoi(n, 'A', 'C', 'B');