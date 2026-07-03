function add(a, b) {
    return a + b;
}
function sub(a, b) {
    return a - b;
}

exports.add1 = (a, b) => a + b;  // annonyomus functions
exports.sub1 = (a, b) => a - b;  // annonyomus functions

module.exports = {
    add,
    sub,
};
