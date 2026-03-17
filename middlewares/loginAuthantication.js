const {body} = require("express-validator");

const RegisterAuthantication = [
    body('username')
    .notEmpty()
    .withMessage("Please Enter a valid Username"),

    body('email')
    .trim()
    .isEmail()
    .withMessage("Please Enter a valid email"),

    body("password")
    .isStrongPassword({
        minLength: 8,
        minUppercase: 1,
        minLowercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })
    .withMessage("The password mush be at least 8 characters long including uppercase, lowercase, symbols, and numbers")

];

const loginAuthantication = [
    body('email')
    .trim()
    .isEmail()
    .withMessage("Please Enter a valid email"),

    body('password')
     .notEmpty()
    .withMessage("The password mush be at least 8 characters long including uppercase, lowercase, symbols, and numbers")

];

module.exports = {RegisterAuthantication, loginAuthantication};