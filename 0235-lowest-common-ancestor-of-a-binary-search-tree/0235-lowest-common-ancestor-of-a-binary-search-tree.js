/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) {
    let curr = root;

    while(curr){
        let val = curr.val;
        if(p.val < val && q.val < val){
            curr = curr.left;
            continue;
        }
        if(p.val > val && q.val > val){
            curr = curr.right;
            continue;
        }
        break;
    }
    return curr;
};