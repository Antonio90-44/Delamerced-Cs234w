/**
 * userController.test.js
 */

const userController = require('../controllers/userControllers');


//POSITIVE INTS
test("that adding 2 + 5 results in 7", () => {
    expect(userController.findSum(2, 5)).toBe(7);
});

//NEGATIVE INTS
test("that adding -3 + -2 results in -5", () => {
    expect(userController.findSum(-3, -2)).toBe(-5);
});

//STRING DIGITS
test("that adding '4' + '5' results in 9", () => {
    expect(userController.findSum('4', '5')).toBe(9);
});

//RANDOM STRINGS
test("that adding 'one' + 'two' results in 'not a number'", () => {
    expect(userController.findSum('one', 'two')).toBe('not a number');
});

// loginUser test structure
test("loginUser function exists", () => {
    expect(userController.loginUser).toBeDefined();
});

//addNewUser test structure
test("addNewUser function exists", () => {
    expect(userController.addNewUser).toBeDefined();
});

// deleteUserById test structure
test("deleteUserById function exists", () => {
    expect(userController.deleteUserById).toBeDefined();
});

//editUserById test structure
test("editUserById function exists", () => {
    expect(userController.editUserById).toBeDefined();
});
