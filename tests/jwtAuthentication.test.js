/**
 * jwtAuthentication.test.js

 */

const jwtAuthention = require('../middleware/requireAuth');
const jwt = require("jsonwebtoken");

//valid token
test("accepts valid token", () => {
    const token = jwt.sign({ userId: "123", userName: "sample" }, "testSecret");

    const req = { headers: { authorization: "Bearer " + token } };
    const res = {};
    const next = jest.fn();

    process.env.JWT_SECRET = "testSecret";

    jwtAuthention(req, res, next);

    expect(req.user.userId).toBe("123");
    expect(next).toHaveBeenCalled();
});
