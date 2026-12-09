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
    let first = null, mid = null, last = null, prev = null;
    function solve(root){
        if(!root) return;
        solve(root.left)
        if(prev && (root.val < prev.val)){
            if(!first){
                first = prev;
                mid = root;
            }
            else if(!last){
                last = root;
            }
        }
        prev = root;
        solve(root.right);
    }
    solve(root);

    let temp = first.val;
    if(first && last) {
        first.val = last.val;
        last.val = temp;
    }else if(first && mid){
        first.val = mid.val;
        mid.val = temp;
    }
};