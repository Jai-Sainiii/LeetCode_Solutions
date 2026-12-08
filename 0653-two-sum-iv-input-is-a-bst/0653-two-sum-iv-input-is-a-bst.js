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
 * @return {boolean}
 */
var findTarget = function(root, k) {
    if(!root.left && !root.right) return false;
    let inorder = [];
    function solve(node){
        if(!node) return;
        solve(node.left);
        inorder.push(node.val);
        solve(node.right);
    }
    solve(root);

    let left = 0, right = inorder.length-1;
    while(left < right){
        let sum = inorder[left] + inorder[right];
        if(sum === k) return true;
        if(sum < k) left++;
        else right--;
    }
    return false;
};