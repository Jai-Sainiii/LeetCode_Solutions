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
 * @return {boolean}
 */
var isValidBST = function(root) {
    function solve(node, min, max){
        if(!node) return true;
        if(node.val <= min || node.val >= max) return false;

        return (solve(node.left, min, node.val) && solve(node.right, node.val, max));
    }

    return solve(root, -Infinity, Infinity);
};