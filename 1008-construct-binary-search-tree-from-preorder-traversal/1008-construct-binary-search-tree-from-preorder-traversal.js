/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @return {TreeNode}
 */
var bstFromPreorder = function(preorder) {
    let pre = 0;

    function solve(ub){
        if(preorder[pre] > ub || pre >= preorder.length) return null;

        let node = new TreeNode(preorder[pre++]);
        node.left = solve(node.val);
        node.right = solve(ub);

        return node;
    }

    return solve(Infinity);
};