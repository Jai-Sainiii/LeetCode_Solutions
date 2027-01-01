/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {
    let m = grid.length;
    let n = grid[0].length;
    let mins = 0;
    let que = [];

    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if(grid[i][j] === 2){
                que.push([i, j, 0]);
            }
        }
    }

    function rotten(row, col, time){
        if(row < 0 || row >= m || col < 0 || col >= n || grid[row][col] !== 1) return;

        grid[row][col] = 2;
        que.push([row, col, time+1]);
    }

    while(que.length){
        let [row, col, time] = que.shift();

        mins = Math.max(mins, time);

        rotten(row, col-1, time);
        rotten(row-1, col, time);
        rotten(row, col+1, time);
        rotten(row+1, col, time);
    }

    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if(grid[i][j] === 1){
                return -1;
            }
        }
    }

    return mins;
};