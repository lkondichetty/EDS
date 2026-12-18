/**
 * Test block for E-002626294: renders each authored link cell as-is so the
 * saved value of each field can be inspected in the page and in the JCR.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  [...block.children].forEach((row, i) => {
    row.dataset.anchorTestRow = i;
  });
}
