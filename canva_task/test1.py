import pytest

def test_array_mutations():
    king = ['naga', 'king', 'Alex']
    king.append('71'); assert king == ['naga', 'king', 'Alex', '71']
    king.pop(); assert king == ['naga', 'king', 'Alex']
    king.pop(0); assert king == ['king', 'Alex']
    king.insert(0, 'king'); assert king == ['king', 'king', 'Alex']
    king.pop(0); assert king == ['king', 'Alex']
    king[0:0] = ['naga', '71', '03', '2003']
    assert king == ['naga', '71', '03', '2003', 'king', 'Alex']