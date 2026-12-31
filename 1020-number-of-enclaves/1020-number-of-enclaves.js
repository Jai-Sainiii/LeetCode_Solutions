/**
 * @param {number[][]} grid
 * @return {number}
 */
var numEnclaves = function(grid) {
    let m = grid.length;
    let n = grid[0].length;
    let cnt = 0;
    let isBoundary = false;
    let finalcnt = 0;

    function solve(row, col){
        if(row < 0 || row >= m || col < 0 || col >= n || grid[row][col] !== 1) return;

        cnt++;

        if(row === 0 || col === 0 || row === m-1 || col === n-1) isBoundary = true;

        grid[row][col] = '$';

        solve(row, col-1);
        solve(row-1, col);
        solve(row, col+1);
        solve(row+1, col);

    }


    for(let row = 0; row < m; row++){
        for(let col = 0; col < n; col++){
            if(grid[row][col] === 1){
                cnt = 0;
                isBoundary = false;

                solve(row, col);

                if(!isBoundary){
                    finalcnt += cnt;
                }
            }
        }
    }

    return finalcnt;
};