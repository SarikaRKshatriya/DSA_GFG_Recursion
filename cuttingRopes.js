/*
Given an array of an integer of size, N. Array contains N ropes of length Ropes[i]. You have to perform a cut operation on ropes such that all of them are reduced by the length of the smallest rope. Display the number of ropes left after every cut. Perform operations till the length of each rope becomes zero. 

Note: IF no ropes left after a single operation, in this case, we print 0. 

Examples:  


Input : Ropes[] = { 5, 1, 1, 2, 3, 5 } 
Output : 4 3 2 
Explanation : In first operation the minimum ropes is 1 so we reduce length 1 from all of them after reducing we left with 4 ropes and we do same for rest.


Input : Ropes[] = { 5, 1, 6, 9, 8, 11, 2, 2, 6, 5 } 
Output : 9 7 5 3 2 1 
*/

function cuttingRopes(Ropes, n)
{
    
    // Sort all Ropes in increasing
    // order of their length
    Ropes.sort();

    let singleOperation = 0;

    // min length rope
    let cuttingLength = Ropes[0];

    // Now traverse through the given 
    // Ropes in increase order of length
    for(let i = 1; i < n; i++)
    {
        
        // After cutting if current rope length
        // is greater than '0' that mean all
        // ropes to it's right side are also
        // greater than 0
        if (Ropes[i] - cuttingLength > 0)
        {
            document.write(n - i + " ");
            
            // Now current rope become 
            // min length rope
            cuttingLength = Ropes[i];
            
            singleOperation++;
        }
    }
    
    // After first operation all ropes
    // length become zero
    if (singleOperation == 0)
        document.write("0");
}

// Driver Code
let Ropes = [ 5, 1, 1, 2, 3, 5 ];
let n = Ropes.length;

cuttingRopes(Ropes, n);

function maxCuts(n, a, b, c){
if(n == 0) return 0;
		if(n < 0)  return -1;
 
		let res = Math.max(maxCuts(n-a, a, b, c), 
		          Math.max(maxCuts(n-b, a, b, c), 
		          maxCuts(n-c, a, b, c)));
 
		if(res == -1)
			return -1;
 
		return res + 1; 
}


