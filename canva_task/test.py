import pytest

def fizzbuzz_check(n):
    if n % 3 == 0 and n % 5 == 0: return "FizzBuzz"
    if n % 3 == 0: return "Fizz"
    if n % 5 == 0: return "Buzz"
    return str(n)

def test_loop_logic():
    mock_data = [3, 5, 15, 7]
    expected_outputs = ["Fizz", "Buzz", "FizzBuzz", "7"]
    assert [fizzbuzz_check(x) for x in mock_data] == expected_outputs