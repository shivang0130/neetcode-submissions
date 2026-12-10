/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let prev = null;
        let current = head;

        while (current !== null) {
            let nextNode = current.next; // Store next node

            current.next = prev; // Reverse pointer

            prev = current; // Move prev forward
            current = nextNode; // Move current forward
        }
        return prev;
    }
}
