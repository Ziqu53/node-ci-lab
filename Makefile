.PHONY: lint test
lint:
	npm --prefix src run lint

test:
	npm --prefix src test
