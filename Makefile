all:
	tree-sitter generate && tree-sitter query query.scm input.txt
