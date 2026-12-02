const totalIntegers = function(input) {
    if (typeof input !== 'object' || input === null) return undefined;

    function recursive(value) {
        let counter = 0;
        if (Number.isInteger(value)) {
        counter++;
        } else if (typeof value === 'object' && value !== null) {
            for (let innerValue of Object.values(value)) {
                counter += recursive(innerValue);
            }
        }
        return counter;
    }

    return recursive(input);
};
  
// Do not edit below this line
module.exports = totalIntegers;
