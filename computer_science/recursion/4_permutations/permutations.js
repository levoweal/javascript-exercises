function nonRetardSplice(array, position, input) {
    const result = array.slice();
    result.splice(position, 0, input);
    return result;
}

const permutations = function(array) {
    if (array.length === 0) {
        return [[]];
    }

    const result = [];

    for (let permutation of permutations(array.slice(1))) {
        for (let i = 0; i<= permutation.length; i++) {
            result.push(nonRetardSplice(permutation, i, array[0]))
        }
    }

    return result;
};
  
// Do not edit below this line
module.exports = permutations;
