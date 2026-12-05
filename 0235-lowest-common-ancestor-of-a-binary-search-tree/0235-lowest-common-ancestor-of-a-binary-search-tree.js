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

    while(root){
        let val = root.val;
        if(p.val < val && q.val < val){
            root = root.left;
            continue;
        }
        if(p.val > val && q.val > val){
            root = root.right;
            continue;
        }
        break;
    }

    return root;

};