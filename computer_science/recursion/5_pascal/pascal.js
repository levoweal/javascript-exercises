const pascal = function(input) {
    if (input === 1) return [1];

    const recursion = pascal(input - 1);
    const result = [1];

    for (let i = 1; i < recursion.length; i++) {
        result.push(recursion[i - 1] + recursion[i]);
    }
    result.push(1);

    return result;
};
  
// Do not edit below this line
module.exports = pascal;
