/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */

  // o(n^2)
var kidsWithCandies = function(candies, extraCandies) {
    const result = [];
    let isBiggest;

    for (let i = 0; i < candies.length; i++) {
      isBiggest = null;

      for (let j = 0; j < candies.length; j++) {
        if (isBiggest !== null && !isBiggest) {
          break;
        }

        const currentKid = candies[i];
        const nextKid = candies[j];
        isBiggest = (extraCandies + currentKid) >= nextKid;
      }

      result[i] = isBiggest;
    }

    return result;
  };

const result = kidsWithCandies([2,3,5,1,3], 3);
console.log({ result });
