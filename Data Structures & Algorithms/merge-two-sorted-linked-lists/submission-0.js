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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let dummy = new ListNode(0);
        let tail = dummy;

        let point1 = list1;
        let point2 = list2;

        while (point1 !== null && point2 !== null) {

            if (point1.val <= point2.val) {

                tail.next = point1;
                point1 = point1.next;

            } else {

                tail.next = point2;
                point2 = point2.next;

            }

            tail = tail.next;
        }

        // Attach remaining nodes
        if (point1 !== null) {
            tail.next = point1;
        }

        if (point2 !== null) {
            tail.next = point2;
        }

        return dummy.next;

    }
}
