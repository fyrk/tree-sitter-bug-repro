module.exports = grammar({
  name: 'anchorbug',

  rules: {
    source_file: $ => repeat(choice($.trailing_sep, $.leading_sep, $.trailing_named)),

    // BUG: repeat body ENDS with an ANONYMOUS seperator, and a bare duplicate
    // symbol follows the repeat. input T a.b.c
    trailing_sep: $ => seq('T', repeat(seq($.name, '.')), $.name),

    // CORRECT 1: repeat body STARTS with seperator. input L a.b.c
    leading_sep: $ => seq('L', $.name, repeat(seq('.', $.name))),

    // CORRECT 2: same shape as `leading_sep` but a named node (tag) sits
    // between the name and the seperator inside the repeat. input N a!.b!.c
    // This one behaves correctly, pointing to has_later_siblings / has_later_named_sibling issue
    trailing_named: $ => seq('N', repeat(seq($.name, $.tag, '.')), $.name),

    tag: $ => '!',
    name: $ => /[a-z]+/,
  }
});

