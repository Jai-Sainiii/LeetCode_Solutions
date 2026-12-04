/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function(root, k) {
    let count = 0, ans = -1;
    function solve(node){
        if(node === null || count >= k) return;

        solve(node.left);
        count++;
        if(count === k) ans = node.val;
        solve(node.right);
    }
    solve(root);

    return ans;
};