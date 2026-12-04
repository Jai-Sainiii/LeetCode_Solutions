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
    let inorder = [];
    function solve(node){
        if(node === null) return;

        solve(node.left);
        inorder.push(node.val);
        solve(node.right);
    }
    solve(root);

    return inorder[k-1];
};