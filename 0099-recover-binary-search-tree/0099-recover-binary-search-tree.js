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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function(root) {
    let inorder = [];
    function in_order(node){
        if(!node) return;
        in_order(node.left);
        inorder.push(node.val);
        in_order(node.right);
    }
    let curr = root;
    in_order(curr);
    inorder.sort((a,b) => a-b);

    let ptr = 0;
    function solve(root){
        if(!root) return;
        solve(root.left);
        if(root.val !== inorder[ptr]) root.val = inorder[ptr];
        ptr++;
        solve(root.right);
    }
    solve(root);
};