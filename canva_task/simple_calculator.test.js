const { add, subtract, multiply, divide } = require('./simple_calculator');
const { add_user, remove_user, find_email, find_id } = require('./user');

describe('Simple Calculator Unit Test Suite', () => {

    // --- ADD FUNCTION TESTS ---
    test('adds 1 + 2 to equal 3', () => {
        expect(add(1, 2)).toBe(3);
    });

    test('adds -1 + 2 to equal 1', () => {
        expect(add(-1, 2)).toBe(1);
    });

    // --- SUBTRACT FUNCTION TESTS ---
    test('subtracts 5 - 3 to equal 2', () => {
        expect(subtract(5, 3)).toBe(2);
    });


    // --- MULTIPLY FUNCTION TESTS (Rubric: Implements 2 Unit Tests) ---
    // Test 1 for multiply
    test('multiplies 2 * 3 to equal 6', () => {
        expect(multiply(2, 3)).toBe(6);
    });

    // Test 2 for multiply
    test('multiplies a positive number by a negative number correctly', () => {
        expect(multiply(4, -5)).toBe(-20);
    });


    // --- DIVIDE FUNCTION TESTS (Rubric: Implements 2 Unit Tests) ---
    // Test 1 for divide
    test('divides 10 / 2 to equal 5', () => {
        expect(divide(10, 2)).toBe(5);
    });

    // Test 2 for divide (Edge Case)
    test('divides 10 / 0 to return an error string message', () => {
        expect(divide(10, 0)).toBe("Error: Division by zero is not allowed.");
    });

});

// const { divide } = require('./simple_calculator');

describe('Task 3: TDD Division by Zero Test', () => {

    test('Unit test verifies the function divide() by passing 0 as the second argument', () => {
        // Asserting that passing 0 as the second argument returns our error string literal
        expect(divide(10, 0)).toBe("Error: Division by zero is not allowed.");
    });

});

describe('User Management Unit Test Suite', () => {

    // --- ADD USER TESTS ---
    test('add_user returns error when no user is provided', () => {
        expect(add_user()).toBe("Error: No user provided.");
    }); 
    test('add_user returns success message when a user is provided', () => {
        global.user = "John Doe";
        expect(add_user()).toBe("User John Doe added successfully.");
    });

    test('remove_user returns error when no user is provided', () => {
        expect(remove_user()).toBe("Error: No user provided.");
    });

    test('find_email returns error when no email is provided', () =>{
        expect(find_email()).toBe("Error: No email provided.");
    })
    
    test('find_email returns user when email is provided', () =>{
        global.email = "john.doe@example.com";
        expect(find_email()).toBe("Email john.doe@example.com found successfully.");
    })

    test('find_id returns error when no ID is provided', () =>{
        expect(find_id()).toBe("Error: No ID provided.");
    })
    
    test('find_id returns user when ID is provided', () =>{
        global.id = "12345";
        expect(find_id()).toBe("ID 12345 found successfully.");
    })
});
