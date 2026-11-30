const contains = function(obj, value) {
    if (obj === null || typeof obj !== 'object') return false;
    if (Object.values(obj).includes(value)) return true;
    for (let innerObj of Object.values(obj)) {
        if (contains(innerObj, value)) return true;
    }
    return false;
};
  
// Do not edit below this line
module.exports = contains;
